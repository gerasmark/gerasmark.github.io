// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-projects",
          title: "projects",
          description: "EU-funded projects I work on at Netcompany, followed by my own research and applications.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-travel",
          title: "travel",
          description: "Places I have been and notes from the road.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/travel/";
          },
        },{id: "projects-acceptremote",
          title: 'AcceptRemote',
          description: "Making remote operation of vehicles safe, trusted and widely accepted.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/acceptremote/";
            },},{id: "projects-agroboost",
          title: 'AGROBOOST',
          description: "Robotics, AI and augmented reality for safer, more inclusive farming.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/agroboost/";
            },},{id: "projects-ganndalf",
          title: 'GANNDALF',
          description: "Collaboration and decision support tools for investigating cybercrime.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ganndalf/";
            },},{id: "projects-greek-jobs",
          title: 'Greek Jobs',
          description: "An interactive map of the Greek labour market, built on official statistics.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/greek-jobs/";
            },},{id: "projects-greenest",
          title: 'GreeNest',
          description: "Zero-emission buildings through low-carbon materials and circular construction.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/greenest/";
            },},{id: "projects-homage",
          title: 'HOMAGE',
          description: "Human and AI reasoning combined to keep critical infrastructure resilient.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/homage/";
            },},{id: "projects-hs4u",
          title: 'HS4U',
          description: "Healthier, safer design for large passenger and cruise ships.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/hs4u/";
            },},{id: "projects-knoware",
          title: 'KnoWare',
          description: "Detecting and forecasting emerging capabilities in general-purpose AI.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/knoware/";
            },},{id: "projects-mindpixels",
          title: 'MindPixels',
          description: "EEG signals turned into images, with deep learning baselines for classification.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/mindpixels/";
            },},{id: "projects-morning-brief",
          title: 'Morning Brief',
          description: "A daily Greek news briefing, clustered, ranked and summarised with LLMs.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/morning-brief/";
            },},{id: "projects-multicover",
          title: 'MultiCover',
          description: "Music cover generation across cultures and instruments, with two public datasets.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/multicover/";
            },},{id: "projects-ollama-dashboard",
          title: 'Ollama Dashboard',
          description: "Self-hosted monitoring for local LLM deployments with Prometheus and Grafana.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ollama-dashboard/";
            },},{id: "projects-reproducing-unseen-modality-interaction",
          title: 'Reproducing Unseen Modality Interaction',
          description: "A reproduction of a NeurIPS 2023 paper on the MSR-VTT video retrieval task.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/unseen-modality-interaction/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%67%65%72%61%73%6D%61%72%6B%32%30%31%38@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/gerasmark", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/gerasimos-markantonatos", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
