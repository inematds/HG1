# Tier 3.1 - Programando Unitree G1

> **Revisão documental em dezembro de 2026.** Todo o código deste tier foi conferido (nomes, assinaturas e tópicos, sem rodar num G1 físico) contra os repositórios oficiais [unitree_sdk2](https://github.com/unitreerobotics/unitree_sdk2), [unitree_sdk2_python](https://github.com/unitreerobotics/unitree_sdk2_python) e [unitree_ros2](https://github.com/unitreerobotics/unitree_ros2) (acesso em 22/12/2026). A versão de novembro de 2025 usava uma API inventada (`G1Robot`, `JointCommand`, `MotionCommand`), especificações e preços sem fonte; foi reescrita.

## Visão Geral

Dez módulos para programar o robô humanoide **Unitree G1** com o SDK oficial.

:::warning
O SDK só funciona no **G1 EDU**. O G1 básico não permite programar. Fonte: [unitree.com/g1](https://www.unitree.com/g1), acesso em 22/12/2026.
:::

**Público-alvo:** quem vai programar um G1 EDU, ou quer aprender no simulador antes.
**Pré-requisitos:** Tier 3.0 (Programação Geral de Humanoides), Python, linha de comando Linux.
**Sem robô?** Quase tudo pode ser feito no simulador oficial [unitree_mujoco](https://github.com/unitreerobotics/unitree_mujoco).

## Estrutura dos Módulos

1. **Introdução ao SDK do G1:** os três repositórios oficiais, instalação, rede e primeiro programa (só leitura).
2. **Comunicação DDS:** tópicos reais do G1 (`rt/lowstate`, `rt/lowcmd`, `rt/arm_sdk`...), domain id, interface e diagnóstico.
3. **Controle de Baixo Nível:** `LowCmd_`, ganhos `kp`/`kd`, CRC, modo de depuração e segurança.
4. **Estados e Sensores:** o que o `LowState` traz (IMU, motores, controle remoto) e o que não traz.
5. **Locomoção:** `LocoClient` e o caminho oficial de RL (Treinar → Play → Sim2Sim → Sim2Real).
6. **Braços:** ações prontas, `rt/arm_sdk`, mão Dex3-1, cinemática com o URDF oficial e Pinocchio.
7. **ROS 2:** os tópicos do G1 direto no ROS 2, URDF e TF; o que falta para MoveIt 2 e Nav2.
8. **Visão e Percepção:** câmera de profundidade e LiDAR, teleimager, pyrealsense2, opções de SLAM.
9. **Autonomia:** máquina de estados e árvores de comportamento sobre chamadas reais, com limites de segurança.
10. **Deploy:** computador de desenvolvimento, systemd, Docker, logs e atualização.

## O que este tier não tem

- Certificado, mentoria ou suporte: o curso é gratuito e aberto.
- Funções prontas de "subir escada", "pick and place" ou "usar elevador": o SDK não tem; os módulos explicam o que existe para cada objetivo.

## Como Usar

1. Siga os módulos em ordem (1 → 10).
2. Rode cada exemplo primeiro no simulador.
3. No robô real, comece sempre com o robô suspenso e alguém com o controle remoto.

## Recursos Oficiais

- [Organização da Unitree no GitHub](https://github.com/unitreerobotics)
- [Centro de documentação da Unitree](https://support.unitree.com/home/en/G1_developer)
- [Distribuições do ROS 2](https://docs.ros.org/en/rolling/Releases.html)
- [Cyclone DDS](https://github.com/eclipse-cyclonedds/cyclonedds)

## Contribuição

Para sugestões ou correções, abra uma issue no repositório principal.

---

**Criado:** 23 de novembro de 2025
**Revisado:** 22 de dezembro de 2026
