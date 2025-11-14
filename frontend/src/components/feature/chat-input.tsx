import { zodResolver } from "@hookform/resolvers/zod";
import { PopoverClose } from "@radix-ui/react-popover";
import { ToggleGroup, ToggleGroupItem } from "@radix-ui/react-toggle-group";
import {
	AlignHorizontalDistributeCenter,
	MessageSquare,
	MessageSquareCode,
	MessageSquareText,
	MessageSquareX,
	SendHorizontal
} from "lucide-react";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Spinner } from "@/components/ui/spinner";
import { LocalStorageKeys } from "@/lib/constants/local-storage-keys";
import { MODELS } from "@/lib/constants/models";
import { chatFormSchema, type IChatData, type IChatForm } from "@/lib/schemas/chat";
import { cn } from "@/lib/utils";
import { iconVariants } from "@/lib/variants/iconVariants";

const MESSAGES = [
	"Qual é a de hoje?",
	"Astarion ou Gale?",
	"Sukuna ou Gojo?",
	"Scorpion ou Sub-Zero?",
	"No que você está pensando?",
	"Viu o Itachi vs Sasuke?"
];

type IChatInputProps = Pick<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "rows" | "className"> & {
	isLoading?: boolean;
	isResponding: boolean;
	onSubmit: (data: IChatData) => void;
};

const getInitialProvider = (): IChatForm["provider"] => {
	const storedValue = localStorage.getItem(LocalStorageKeys.PROVIDER_PREFERENCE);
	const validatedValue = chatFormSchema.shape.provider.safeParse(storedValue);
	if (validatedValue.success) {
		return validatedValue.data;
	}
	return "liza";
};

function ChatInput({ rows = 1, isLoading, isResponding, onSubmit, className }: IChatInputProps) {
	const randomMessage = React.useRef(MESSAGES[Math.floor(Math.random() * MESSAGES.length)]);

	const {
		register,
		handleSubmit,
		watch,
		resetField,
		control,
		formState: { dirtyFields, isValid, errors }
	} = useForm<IChatForm>({
		resolver: zodResolver(chatFormSchema),
		defaultValues: {
			provider: getInitialProvider(),
			content: ""
		}
	});

	const isDirty = dirtyFields.content;

	let MessageIcon: React.FC<React.SVGProps<SVGSVGElement>>;
	let messageIconClass: string;
	let messageIconTitle: string;

	switch (true) {
		case isResponding: {
			MessageIcon = MessageSquareCode;
			messageIconClass = cn("animate-pulse text-primary");
			messageIconTitle = "IA está processando sua mensagem";
			break;
		}
		case isDirty && isValid:
			MessageIcon = MessageSquareText;
			messageIconClass = cn("text-primary");
			messageIconTitle = "Pronto para enviar";
			break;
		case isDirty && !isValid:
			MessageIcon = MessageSquareX;
			messageIconClass = cn("stroke-destructive");
			messageIconTitle = errors.content?.message ? errors.content.message : "Mensagem inválida";
			break;

		default:
			MessageIcon = MessageSquare;
			messageIconClass = "";
			messageIconTitle = "Digite sua mensagem";
			break;
	}

	const modelLabel = MODELS[watch("provider")].label;

	const handleAutoGrow = (event: React.FormEvent<HTMLTextAreaElement>) => {
		const textarea = event.currentTarget;

		textarea.style.height = "auto";

		textarea.style.height = `${textarea.scrollHeight}px`;
	};

	const onSubmitForm = (data: IChatForm) => {
		onSubmit(data);
		resetField("content");
	};

	const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
		if (event.key === "Enter" && !event.shiftKey) {
			event.preventDefault();
			handleSubmit(onSubmitForm)();
		}
	};

	const handleChangeProvider = (value: string) => {
		localStorage.setItem(LocalStorageKeys.PROVIDER_PREFERENCE, value);
	};

	return (
		<form onSubmit={handleSubmit(onSubmitForm)} className="flex w-full flex-col rounded-3xl bg-muted shadow">
			<div className="flex w-full px-4 pt-4">
				<textarea
					aria-label="Digite sua mensagem"
					className={cn("max-h-40 w-full resize-none p-2 outline-none", className)}
					rows={rows}
					onKeyDown={handleKeyDown}
					onInput={handleAutoGrow}
					placeholder={randomMessage.current}
					{...register("content")}
				/>
			</div>
			<section className="flex items-end justify-between p-2 pl-4">
				<section className="flex items-center gap-2">
					<Badge variant="secondary" className="bg-blue-500 text-white dark:bg-blue-600">
						{modelLabel}
					</Badge>
					<span title={messageIconTitle}>
						<MessageIcon className={iconVariants({ size: "sm", className: messageIconClass })} />
					</span>
				</section>
				<section className="flex items-center gap-2">
					<Popover>
						<PopoverTrigger asChild>
							<Button title="Escolher IA" aria-label="Escolher provedor de IA" size="icon" className="rounded-2xl">
								<AlignHorizontalDistributeCenter className={iconVariants({ size: "sm" })} />
							</Button>
						</PopoverTrigger>
						<PopoverContent side="top" align="end" className="w-max rounded-2xl p-2">
							<Controller
								control={control}
								name="provider"
								render={({ field: { onChange, ...rest } }) => {
									return (
										<ToggleGroup
											type="single"
											className="flex gap-2"
											onValueChange={(value) => {
												if (!value) return;
												onChange(value);
												handleChangeProvider(value);
											}}
											{...rest}
										>
											{Object.values(MODELS).map(({ value, label }) => (
												<PopoverClose key={value} asChild>
													<ToggleGroupItem
														value={value}
														className="rounded-lg bg-accent px-3 py-2 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
													>
														{label}
													</ToggleGroupItem>
												</PopoverClose>
											))}
										</ToggleGroup>
									);
								}}
							/>
						</PopoverContent>
					</Popover>
					<Button
						title="Enviar"
						aria-label="Enviar mensagem"
						size="icon"
						className="rounded-2xl"
						type="submit"
						disabled={isLoading || isResponding || !isDirty || !isValid}
					>
						{!isLoading && <SendHorizontal className={iconVariants({ size: "sm" })} />}
						{isLoading && <Spinner />}
					</Button>
				</section>
			</section>
		</form>
	);
}

export { ChatInput };
