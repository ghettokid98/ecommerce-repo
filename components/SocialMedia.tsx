import { Facebook, Github, Linkedin, Youtube } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip"
import Link from "next/link"
import { cn } from "@/lib/utils";

const socilaLinks = [
    {
        title:"Youtube",
        href:"",
        icon: <Youtube className="w-5 h-5 text-red-600"/>
    },
    
    {
        title:"Github",
        href:"",
        icon: <Github className="w-5 h-5"/>
    },
    {
        title:"Linkedin",
        href:"",
        icon: <Linkedin className="w-5 h-5 text-blue-600"/>
    },
    {
        title:"Facebook",
        href:"",
        icon: <Facebook className="w-5 h-5 text-blue-600"/>
    },
]

interface Props{
    className?:string;
    iconClassName?:string;
    tooltipClassName?:string;
}

function SocialMedia({className,iconClassName,tooltipClassName}:Props) {
  return (
    <TooltipProvider>
        <div className={cn("flex items-center gap-3.5",className)}>
            {
                socilaLinks?.map((item)=>(
                    <Tooltip key={item.title}>
                        <TooltipTrigger asChild>
                          <Link href={item.href} key={item.title} target="_blank" rel="noonpener noreferrer" className={cn("p-2 border rounded-full hover:text-white hover:border-green-400 duration-300 transion ease-in-out",iconClassName)}>
                            {item.icon}
                          </Link>
                        </TooltipTrigger>
                        <TooltipContent className={cn("text-black font-semibold bg-white ",tooltipClassName)}>{item?.title}</TooltipContent>
                    </Tooltip>
                ))
            }
        </div>

    </TooltipProvider>
  )
}

export default SocialMedia