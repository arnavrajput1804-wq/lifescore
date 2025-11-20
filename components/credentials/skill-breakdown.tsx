'use client'

export function SkillBreakdown() {
  const categories = [
    {
      name: 'Frontend Development',
      skills: [
        { name: 'React', score: 95 },
        { name: 'Vue.js', score: 75 },
        { name: 'CSS/Tailwind', score: 88 },
      ],
    },
    {
      name: 'Backend Development',
      skills: [
        { name: 'Node.js', score: 85 },
        { name: 'Python', score: 72 },
        { name: 'Database Design', score: 82 },
      ],
    },
    {
      name: 'DevOps & Infrastructure',
      skills: [
        { name: 'Docker', score: 78 },
        { name: 'Kubernetes', score: 68 },
        { name: 'CI/CD', score: 80 },
      ],
    },
  ]

  return (
    <div className="space-y-8">
      {categories.map((category, catIndex) => (
        <div key={catIndex}>
          <h3 className="font-semibold text-lg mb-4">{category.name}</h3>
          <div className="space-y-4">
            {category.skills.map((skill, skillIndex) => (
              <div key={skillIndex}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">{skill.name}</span>
                  <span className="text-sm font-semibold text-primary">{skill.score}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-500"
                    style={{ width: `${skill.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
