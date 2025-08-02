// 考试题目数据 - 简化结构
export const examData = {
  '同理心': {
    '简单': {
      '第1题': {},
      '第3题': {},
      '第8题': {}
    },
    '普通': {
      '第2题': {},
      '第5题': {},
      '第13题': {}
    },
    '困难': {
      '第7题': {},
      '第11题': {}
    }
  },
  
  '机会判断': {
    '简单': {
      '第4题': {},
      '第6题': {}
    },
    '普通': {
      '第9题': {},
      '第12题': {}
    },
    '困难': {
      '第15题': {}
    }
  },
  
  '系统能力': {
    '简单': {
      '第10题': {}
    },
    '普通': {
      '第14题': {}
    },
    '困难': {
      '第16题': {}
    }
  },
  
  '用户体验': {
    '简单': {
      '第17题': {}
    },
    '普通': {
      '第18题': {}
    }
  },
  
  '创新模式': {
    '普通': {
      '第19题': {}
    },
    '困难': {
      '第20题': {}
    }
  },
};

// 获取所有技能类型
export function getSkillTypes() {
  return Object.keys(examData);
}

// 获取指定技能的难度等级
export function getDifficultyLevels(skill) {
  return Object.keys(examData[skill] || {});
}

// 获取指定技能和难度的题目
export function getQuestions(skill, difficulty) {
  return Object.keys(examData[skill]?.[difficulty] || {});
}

// 随机获取一道题目
export function getRandomQuestion() {
  const skills = getSkillTypes();
  const randomSkill = skills[Math.floor(Math.random() * skills.length)];
  
  const difficulties = getDifficultyLevels(randomSkill);
  const randomDifficulty = difficulties[Math.floor(Math.random() * difficulties.length)];
  
  const questions = getQuestions(randomSkill, randomDifficulty);
  const randomQuestion = questions[Math.floor(Math.random() * questions.length)];
  
  return {
    skill: randomSkill,
    difficulty: randomDifficulty,
    questionId: randomQuestion
  };
}

// 题目统计信息
export function getExamStats() {
  let totalQuestions = 0;
  let statsBySkill = {};
  
  Object.keys(examData).forEach(skill => {
    let skillTotal = 0;
    statsBySkill[skill] = {};
    
    Object.keys(examData[skill]).forEach(difficulty => {
      const questionCount = Object.keys(examData[skill][difficulty]).length;
      skillTotal += questionCount;
      totalQuestions += questionCount;
      statsBySkill[skill][difficulty] = questionCount;
    });
    
    statsBySkill[skill].total = skillTotal;
  });
  
  return {
    total: totalQuestions,
    bySkill: statsBySkill
  };
}