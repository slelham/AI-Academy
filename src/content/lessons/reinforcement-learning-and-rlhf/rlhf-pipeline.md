# The RLHF Pipeline

1. Pretrain base LM
2. Supervised fine-tune on demonstrations
3. Train reward model from comparisons
4. Optimize policy with RL (e.g., PPO) against reward model
