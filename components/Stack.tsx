import type { IconType } from 'react-icons'
import { FiLayout, FiUsers, FiSmile, FiGrid, FiTrendingUp, FiMousePointer, FiSearch, FiPlayCircle, FiActivity, FiBarChart2, FiBox, FiCheckCircle, FiDatabase, FiLayers, FiTerminal, FiTarget } from 'react-icons/fi'
import { SiC, SiFigma, SiVmware, SiAnaconda, SiBlender, SiGooglecolab, SiJupyter, SiKalilinux, SiWireshark } from 'react-icons/si'
import { FaWindows } from 'react-icons/fa'
import {
  SiUnity, SiWebgl, SiSupabase, SiFlutter, SiDart, SiGreensock, SiHtml5, SiCss3, SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiTailwindcss, SiReactrouter, SiRadixui, SiVite, SiPython, SiFastapi, SiPydantic, SiSqlalchemy, SiPostgresql, SiRedis, SiPhp, SiLaravel, SiMysql, SiNodedotjs, SiExpress, SiGooglegemini, SiScikitlearn, SiNumpy, SiPandas, SiChartdotjs, SiThreedotjs, SiFramer, SiGit, SiGithubactions, SiPytest, SiK6, SiDocker, SiLinux, SiFedora, SiNgrok
} from 'react-icons/si'

const logos: Record<string, [IconType, string]> = {
  UI: [FiLayout, '#b29fff'],
  UX: [FiUsers, '#64deff'],
  CX: [FiSmile, '#ffa871'],
  'Design systems': [FiGrid, '#c9aaff'],
  Animation: [FiPlayCircle, '#eb99d6'],
  KPI: [FiTrendingUp, '#6fdea4'],
  CTA: [FiMousePointer, '#ff7952'],
  SEO: [FiSearch, '#85bcff'],
  Figma: [SiFigma, '#ff7961'],
  VMware: [SiVmware, '#8bcc50'],
  C: [SiC, '#83a6da'],
  Java: [() => <svg width="1em" height="1em"><image href="/java.svg" width="100%" height="100%" /></svg>, '#fff'],
  'Google Stitch': [() => <svg width="1em" height="1em"><image href="/stitch.png" width="100%" height="100%" /></svg>, '#fff'],
  Wireshark: [SiWireshark, '#43a4ec'],
  'Kali Linux': [SiKalilinux, '#65a4ff'],
  Blender: [SiBlender, '#f5792a'],
  'Google Colab': [SiGooglecolab, '#f9ab00'],
  Jupyter: [SiJupyter, '#f37626'],
  Anaconda: [SiAnaconda, '#44b872'],
  'Hugging Face': [() => <svg width="1em" height="1em"><image href="/huggingface.svg" width="100%" height="100%" /></svg>, '#ffd21e'],
  MCP: [() => <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true"><image href="/mcp.svg" width="24" height="24" /></svg>, '#fff'],
  Nmap: [FiTarget, '#77bdeb'],
  Alembic: [FiDatabase, '#f1be80'],
  Recharts: [FiBarChart2, '#29c8b9'],
  'React Three Fiber': [FiBox, '#61dafb'],
  Drei: [FiLayers, '#bf99ff'],
  'Unit testing': [FiCheckCircle, '#87d766'],
  HTTPX: [FiActivity, '#6ccaf7'],
  'Docker Compose': [SiDocker, '#149dec'],
  WSL: [FiTerminal, '#59b7ff'],
  'HTML': [SiHtml5, '#e34f26'],
  'CSS': [SiCss3, '#389aff'],
  'JavaScript': [SiJavascript, '#f7df1e'],
  'TypeScript': [SiTypescript, '#419bff'],
  'React': [SiReact, '#61dafb'],
  'Next.js': [SiNextdotjs, '#ffffff'],
  'Tailwind CSS': [SiTailwindcss, '#38bdf8'],
  'React Router': [SiReactrouter, '#f44250'],
  'Radix UI': [SiRadixui, '#ffffff'],
  'Vite': [SiVite, '#bb86ff'],
  'Python': [SiPython, '#549def'],
  'FastAPI': [SiFastapi, '#16baa7'],
  'Pydantic': [SiPydantic, '#ec4899'],
  'SQLAlchemy': [SiSqlalchemy, '#e14141'],
  'PostgreSQL': [SiPostgresql, '#69a3ce'],
  'Redis': [SiRedis, '#ff4438'],
  'PHP': [SiPhp, '#969ed9'],
  'Laravel': [SiLaravel, '#ff463d'],
  'MySQL': [SiMysql, '#54a3cf'],
  'Node.js': [SiNodedotjs, '#71c562'],
  'Express': [SiExpress, '#ffffff'],
  'Gemini API': [SiGooglegemini, '#79a5ff'],
  'scikit-learn': [SiScikitlearn, '#ffa637'],
  'NumPy': [SiNumpy, '#5da9df'],
  'pandas': [SiPandas, '#b798ff'],
  'Chart.js': [SiChartdotjs, '#ff6384'],
  'Three.js': [SiThreedotjs, '#ffffff'],
  'Framer Motion': [SiFramer, '#ffffff'],
  'Git': [SiGit, '#f05032'],
  'GitHub Actions': [SiGithubactions, '#438aff'],
  'pytest': [SiPytest, '#53aade'],
  'k6': [SiK6, '#a287ff'],
  'Docker': [SiDocker, '#2396ed'],
  'Linux': [SiLinux, '#f5c243'],
  'Fedora Server': [SiFedora, '#5799db'],
  'ngrok': [SiNgrok, '#b498ff'],
  Unity: [SiUnity, '#fff'],
  WebGL: [SiWebgl, '#ef5656'],
  Supabase: [SiSupabase, '#3ecf8e'],
  Flutter: [SiFlutter, '#54c5f8'],
  Dart: [SiDart, '#28b8ee'],
  GSAP: [SiGreensock, '#89e84a'],
  Windows: [FaWindows, '#39aaff'],
}

export default function Stack({ tools }: { tools: string[] }) {
  return <ul className="stack" aria-label="Skills and tools">
    {tools.map(name => {
      const entry = logos[name]
      if (!entry) return <li key={name}>{name}</li>
      const [Icon, color] = entry
      return <li key={name} className="logo" tabIndex={0} aria-label={name}>
        <Icon color={color} aria-hidden="true" />
        <span>{name}</span>
      </li>
    })}
  </ul>
}
