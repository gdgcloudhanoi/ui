import {
  DiscordIcon,
  FacebookIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  XIcon,
} from "@/components/ui/social"

const icons = [
  GitHubIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  XIcon,
  DiscordIcon,
]

export default function SocialDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6 text-muted-foreground">
      {icons.map((Icon, index) => (
        <Icon key={index} className="size-5" />
      ))}
    </div>
  )
}
