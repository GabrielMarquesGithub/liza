import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { FormCard } from "@/components/ui/form-card";
import { Input } from "@/components/ui/input";
import { Typography } from "@/components/ui/typography";
import { useAuth } from "@/contexts/auth-context";
import { type GetMeUser200, getGetMeUserQueryKey, useUpdateMeUser } from "@/generated/orval/api";
import { type IUpdateUserData, type IUpdateUserForm, updateUserFormSchema } from "@/lib/schemas/user";

function Profile() {
	const { user } = useAuth();

	if (!user) {
		throw new Error("Usuário não autenticado");
	}

	const queryClient = useQueryClient();

	const form = useForm<IUpdateUserForm>({
		resolver: zodResolver(updateUserFormSchema),
		defaultValues: {
			...user,
			name: user.name
		}
	});

	const { mutate, isPending } = useUpdateMeUser({
		mutation: {
			onSuccess: (data) => {
				toast.success("Perfil atualizado com sucesso!");
				queryClient.setQueryData<GetMeUser200>(getGetMeUserQueryKey(), (oldData) => {
					return {
						...oldData,
						...data
					};
				});
				form.reset(data);
			},
			onError: (data) => {
				toast.error(data?.response?.data?.message || "Erro ao atualizar perfil.");
			}
		}
	});

	function onSubmit(values: IUpdateUserData) {
		mutate({ data: values });
	}

	return (
		<FormCard>
			<section>
				<Typography variant="title" as="h2" className="mb-2 line-clamp-3">
					Olá, {user.name}
				</Typography>
				<Typography variant="subtitle" as="p" className="text-muted-foreground">
					Atualize suas informações de perfil
				</Typography>
			</section>
			<section className="w-full">
				<Form {...form}>
					<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
						<FormField
							control={form.control}
							name="name"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Nome</FormLabel>
									<FormControl>
										<Input type="text" {...field} />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="email"
							render={({ field }) => (
								<FormItem>
									<FormLabel>E-mail</FormLabel>
									<FormControl>
										<Input type="email" {...field} />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<section className="space-y-2">
							<Button type="submit" className="w-full" disabled={isPending || !form.formState.isDirty}>
								Salvar
							</Button>
						</section>
					</form>
				</Form>
			</section>
		</FormCard>
	);
}

export { Profile };
