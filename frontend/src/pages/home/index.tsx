import { useQueryClient } from "@tanstack/react-query";
import { BrainCircuit, Earth, Zap } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { ChatInput } from "@/components/feature/chat-input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Message } from "@/components/ui/message";
import { Typography } from "@/components/ui/typography";
import { useAuth } from "@/contexts/auth-context";
import { getGetChatQueryKey, useCreateChat } from "@/generated/orval/api";
import { LINKS } from "@/lib/constants/links";
import { useIsMobile } from "@/lib/hooks/useIsMobile";
import type { IChatData } from "@/lib/schemas/chat";
import { iconVariants } from "@/lib/variants/iconVariants";

function Home() {
	const isMobile = useIsMobile("--breakpoint-md");
	const navigate = useNavigate();
	const queryClient = useQueryClient();

	const { isAuthenticated, isLoading } = useAuth();

	const { mutate, isPending } = useCreateChat({
		mutation: {
			onSuccess: (data) => {
				const queryKey = getGetChatQueryKey(data.chat.id);
				queryClient.setQueryData(queryKey, {
					...data.chat,
					messages: [data.userMessage, data.aiMessage]
				});
				navigate(LINKS.chat(data.chat.id));
			},
			onError: (error) => {
				toast.error(error.response?.data.message || "Erro ao enviar mensagem.");
			}
		}
	});

	const handleSubmit = (data: IChatData) => {
		if (!isAuthenticated) {
			navigate(LINKS.signin);
			return;
		}

		mutate({ data });
	};

	return (
		<main className="flex flex-col gap-40" id="home">
			<section className="mx-auto flex h-[calc(100dvh---spacing(24))] flex-col items-center justify-between px-4 pt-25 md:h-auto md:gap-25 md:pt-40">
				<section className="flex max-w-100 flex-col md:max-w-150 md:gap-5 lg:max-w-250">
					<Typography
						variant="title"
						as="h2"
						className="fade-in animation-duration-1000 animate-in text-9xl md:block md:text-center md:text-5xl lg:text-7xl"
					>
						{isMobile && <span className="text-primary">Liza</span>}
						{!isMobile && (
							<React.Fragment>
								+ Produtividade com a <span className="text-primary">Liza</span>, a{" "}
								<span className="text-primary">IA</span> que entende você
							</React.Fragment>
						)}
					</Typography>
					<Typography variant="subtitle" as="p" className="text-4xl md:block md:text-center md:text-base lg:text-lg">
						{isMobile && "Basta iniciar uma conversa."}
						{!isMobile && "Converse sobre tudo em qualquer lugar."}
					</Typography>
				</section>
				<section className="w-full max-w-100 lg:max-w-150">
					<ChatInput isLoading={isLoading} isResponding={isPending} onSubmit={handleSubmit} className="max-h-20" />
				</section>
			</section>
			<section className="mx-auto max-w-7xl px-4" id="features">
				<div className="flex flex-col items-center gap-5">
					<Typography variant="heading" as="h2" className="text-center text-3xl md:text-4xl">
						Uma IA, Múltiplas Possibilidades
					</Typography>
					<Typography variant="subtitle" as="p" className="mt-4 max-w-2xl text-center text-lg">
						Liza foi construída para ser flexível, rápida e se adaptar ao seu jeito de pensar.
					</Typography>
				</div>
				<div className="mt-10 grid grid-cols-1 gap-8 sm:mt-20 md:grid-cols-3">
					<HomeCard
						Icon={<BrainCircuit className={iconVariants({ size: "lg" })} />}
						title="Múltiplos Modelos"
						description="Escolha o provedor de IA que melhor se adapta à sua tarefa. Use Gemini, OpenAI (em breve) ou nossos
									modelos customizados, tudo em um só lugar."
					/>
					<HomeCard
						Icon={<Zap className={iconVariants({ size: "lg" })} />}
						title="Respostas Imediatas"
						description="Nossa infraestrutura otimizada entrega as respostas mais rápido, reduzindo o tempo de espera e aumentando sua
									produtividade."
					/>
					<HomeCard
						Icon={<Earth className={iconVariants({ size: "lg" })} />}
						title="Sempre com Você"
						description="Acesse suas conversas em qualquer dispositivo. Seja no desktop ou no celular, sua conta está sincronizada, 
						garantindo que Liza esteja onde você precisar."
					/>
				</div>
			</section>

			<section className="bg-secondary py-16 md:py-32" id="memory">
				<div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 md:grid-cols-2">
					<div className="order-2 rounded-2xl border bg-background p-4 shadow-lg sm:p-8 md:order-1">
						<div className="flex flex-col gap-4">
							<Message
								message={{
									content: "Tenho muitas duvidas!",
									role: "USER",
									createdAt: new Date().toString(),
									id: "demo-message"
								}}
							/>
							<Message
								message={{
									content:
										"Por favor, me diga: sobre qual tipo de seguro você gostaria de saber mais ou qual é a sua principal dúvida no momento?",
									role: "AI",
									createdAt: new Date().toString(),
									id: "demo-message"
								}}
							/>
							<Message
								message={{
									content: "Preciso de um exame, mas é muito caro. Meu plano de saúde cobre 100% disso?",
									role: "USER",
									createdAt: new Date().toString(),
									id: "demo-message"
								}}
							/>
							<Message
								message={{
									content:
										"Boa pergunta! A cobertura 100% depende do seu contrato. Posso verificar os detalhes exatos da sua apólice para você agora mesmo.",
									role: "AI",
									createdAt: new Date().toString(),
									id: "demo-message"
								}}
							/>
						</div>
					</div>
					<div className="order-1 flex flex-col gap-4 md:order-2">
						<Badge className="w-fit">Memória de Longo Prazo</Badge>
						<Typography variant="heading" as="h3" className="text-3xl md:text-4xl">
							Conversas que fluem.
						</Typography>
						<Typography variant="subtitle" as="p" className="text-lg text-muted-foreground">
							Liza lembra do contexto de suas conversas. Você não precisa se repetir. Continue um projeto de onde parou,
							seja de ontem ou do mês passado.
						</Typography>
					</div>
				</div>
			</section>
		</main>
	);
}

type IHomeCard = {
	title: string;
	Icon: React.ReactElement;
	description: string;
};

function HomeCard({ title, description, Icon }: IHomeCard) {
	return (
		<Card className="transition-shadow duration-300 hover:shadow-md">
			<CardHeader>
				{Icon}
				<CardTitle className="mt-2">{title}</CardTitle>
			</CardHeader>
			<CardContent>
				<Typography variant="caption" as="p">
					{description}
				</Typography>
			</CardContent>
		</Card>
	);
}

export { Home };
