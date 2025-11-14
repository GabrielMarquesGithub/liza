import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { FormCard } from "@/components/ui/form-card";
import { Input } from "@/components/ui/input";
import { Typography } from "@/components/ui/typography";
import { useRegisterUser } from "@/generated/orval/api";
import { LINKS } from "@/lib/constants/links";
import { type ISignupData, type ISignupForm, userSignupFormSchema } from "@/lib/schemas/user";

function Signup() {
	const navigate = useNavigate();

	const form = useForm<ISignupForm>({
		resolver: zodResolver(userSignupFormSchema),
		defaultValues: {
			name: "",
			email: "",
			password: "",
			confirmPassword: ""
		}
	});

	const { mutate } = useRegisterUser({
		mutation: {
			onError(error) {
				toast.error(error.response?.data.message || "Erro ao criar conta. Tente novamente.");

				error.isAxiosError;
			},
			onSuccess() {
				form.reset();
				toast.success("Conta criada com sucesso!");
				navigate(LINKS.signin);
			}
		}
	});

	function onSubmit(values: ISignupData) {
		mutate({ data: values });
	}

	return (
		<FormCard>
			<section>
				<Typography variant="title" as="h2" className="mb-2">
					Criar conta
				</Typography>
				<Typography variant="subtitle" as="p" className="text-muted-foreground">
					Crie sua conta preenchendo o formulário abaixo.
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
						<FormField
							control={form.control}
							name="confirmPassword"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Confirme a senha</FormLabel>
									<FormControl>
										<Input type="password" {...field} />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<section className="space-y-2">
							<Button type="submit" className="w-full">
								Cadastra-se
							</Button>
							<Button variant="outline" type="button" asChild className="w-full">
								<Link to={LINKS.signin}>Já possui uma conta?</Link>
							</Button>
						</section>
					</form>
				</Form>
			</section>
		</FormCard>
	);
}

export { Signup };
