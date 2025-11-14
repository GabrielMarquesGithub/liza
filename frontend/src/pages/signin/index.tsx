import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { toast } from "sonner";
import { setAccessToken } from "@/api/token";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { FormCard } from "@/components/ui/form-card";
import { Input } from "@/components/ui/input";
import { Typography } from "@/components/ui/typography";
import { getGetMeUserQueryKey, useCreateSession } from "@/generated/orval/api";
import { LINKS } from "@/lib/constants/links";
import { type ISigninData, type ISigninForm, userSigninFormSchema } from "@/lib/schemas/user";

function Signin() {
	const navigate = useNavigate();
	const queryClient = useQueryClient();

	const form = useForm<ISigninForm>({
		resolver: zodResolver(userSigninFormSchema),
		defaultValues: {
			email: "",
			password: ""
		}
	});

	const { mutate } = useCreateSession({
		mutation: {
			onError(error) {
				toast.error(error.response?.data.message || "Erro ao acessar conta. Tente novamente.");
			},
			onSuccess(data) {
				setAccessToken(data.accessToken);
				queryClient.setQueryData(getGetMeUserQueryKey(), data.user);
				form.reset();
				navigate(LINKS.chats);
			}
		}
	});

	function onSubmit(values: ISigninData) {
		mutate({ data: values });
	}

	return (
		<FormCard>
			<section>
				<Typography variant="title" as="h2" className="mb-2">
					Ver chats
				</Typography>
				<Typography variant="subtitle" as="p" className="text-muted-foreground">
					Entre na sua conta com seu e-mail e senha.
				</Typography>
			</section>
			<section className="w-full">
				<Form {...form}>
					<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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
						<FormField
							control={form.control}
							name="password"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Senha</FormLabel>
									<FormControl>
										<Input type="password" {...field} />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<section className="space-y-2">
							<Button type="submit" className="w-full">
								Entrar
							</Button>
							<Button variant="outline" type="button" asChild className="w-full">
								<Link to={LINKS.signup}>Ainda não se cadastrou?</Link>
							</Button>
						</section>
					</form>
				</Form>
			</section>
		</FormCard>
	);
}

export { Signin };
