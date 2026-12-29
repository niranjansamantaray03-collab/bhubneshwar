import { Code2, BrainCircuit, Workflow, Smartphone, Palette, ShoppingCart, Search, ShieldCheck, Cloud, BarChart3, Stethoscope, GraduationCap, Factory, Store, Plane, Sprout, Landmark, Headphones } from 'lucide-react';

export const services = [
  { slug:'web-development', title:'Web Development', short:'Digital experiences engineered to turn attention into action.', detail:'High-performance websites and web applications designed around your customers, workflows and business goals.', icon:Code2, tags:['Business websites','Web applications','Progressive web apps'] },
  { slug:'custom-software', title:'Custom Software', short:'Software shaped around the way your business actually works.', detail:'Purpose-built platforms, internal tools and enterprise applications that simplify complex operations and scale with your organisation.', icon:Workflow, tags:['Enterprise platforms','Workflow systems','API development'] },
  { slug:'ai-machine-learning', title:'AI & Machine Learning', short:'Put useful intelligence to work across your organisation.', detail:'Practical AI solutions that help teams discover insights, reduce repetitive work and make better-informed decisions.', icon:BrainCircuit, tags:['AI integration','Predictive models','Intelligent workflows'] },
  { slug:'business-automation', title:'Business Automation', short:'Connect processes, remove friction and give time back to teams.', detail:'Automated workflows and connected systems that reduce manual effort while keeping people in control.', icon:Workflow, tags:['RPA','Process automation','System integration'] },
  { slug:'mobile-app-development', title:'Mobile App Development', short:'Useful mobile products built for real-world use.', detail:'Thoughtful Android, iOS and cross-platform applications with dependable architecture and intuitive user experiences.', icon:Smartphone, tags:['Android & iOS','Cross-platform','Product engineering'] },
  { slug:'ui-ux-design', title:'UI/UX Design', short:'Make complex products feel clear, coherent and effortless.', detail:'Research-led product design, interface systems and prototypes that align user needs with business outcomes.', icon:Palette, tags:['Product strategy','Interface design','Design systems'] },
  { slug:'ecommerce-solutions', title:'E-commerce Solutions', short:'Create shopping journeys that build trust and drive growth.', detail:'Flexible commerce experiences with catalogue, checkout, inventory and integration capabilities.', icon:ShoppingCart, tags:['Online stores','Payments','Commerce integrations'] },
  { slug:'crm-business-systems', title:'CRM & Business Systems', short:'Bring customer information and daily operations together.', detail:'CRM implementation, custom business systems and integrations that give teams a clearer view of their work.', icon:BarChart3, tags:['CRM setup','Lead workflows','Business dashboards'] },
  { slug:'digital-growth', title:'Digital Growth & SEO', short:'Help the right people discover and choose your business.', detail:'Search strategy, content, performance campaigns and ongoing optimisation focused on measurable business outcomes.', icon:Search, tags:['Technical SEO','Content strategy','Performance marketing'] },
  { slug:'quality-assurance', title:'Quality Assurance', short:'Build confidence into every release.', detail:'Structured testing and quality practices that help products remain reliable, usable and secure.', icon:ShieldCheck, tags:['Functional testing','Automation testing','Release assurance'] },
  { slug:'cloud-devops', title:'Cloud & DevOps', short:'Build a dependable foundation for delivery and scale.', detail:'Cloud architecture, deployment pipelines, monitoring and operational practices for modern software teams.', icon:Cloud, tags:['Cloud readiness','CI/CD','Monitoring'] },
  { slug:'data-analytics', title:'Data & Business Intelligence', short:'Turn scattered information into clearer decisions.', detail:'Dashboards, reporting pipelines and analytics foundations that help leaders understand performance.', icon:BarChart3, tags:['Business dashboards','Data integration','Reporting'] }
];

export const industries = [
  {name:'Healthcare', icon:Stethoscope, text:'Connected patient journeys and efficient healthcare operations.'},
  {name:'Education & EdTech', icon:GraduationCap, text:'Digital learning, administration and student experiences.'},
  {name:'Manufacturing', icon:Factory, text:'Software and automation for connected operations.'},
  {name:'Retail & Commerce', icon:Store, text:'Modern customer experiences and commerce operations.'},
  {name:'Tourism & Hospitality', icon:Plane, text:'Booking, discovery and guest engagement experiences.'},
  {name:'Agriculture & Food', icon:Sprout, text:'Digital tools for supply, visibility and business operations.'},
  {name:'Government & Public Sector', icon:Landmark, text:'Accessible digital services and process improvement.'},
  {name:'Professional Services', icon:Headphones, text:'Client portals, workflow systems and business automation.'}
];
export const cities = ['Bhubaneswar','Cuttack','Puri','Rourkela'];
