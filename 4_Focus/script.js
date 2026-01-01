const checkBoxList = document.querySelectorAll('.custom-checkbox')
const inputFields = document.querySelectorAll('.goal-input')
const errorLabel = document.querySelector('.error-label')   // single element
const progressBar = document.querySelector('.form-task')
const progressValue = document.querySelector('.progress-value')
const allGoals = JSON.parse(localStorage.getItem('allGoals')) || {}


let completedGoalsCount = Object.values(allGoals).filter((goal) => goal.completed).length
progressValue.style.width = `${(completedGoalsCount /3)* 100}%`
progressValue.firstElementChild.innerText = `${completedGoalsCount}/3 Completed`

checkBoxList.forEach((checkbox) => {
    checkbox.addEventListener('click', (e) => {
        const allGoalsAdded = [...inputFields].every(input => input.value)

        if (allGoalsAdded) {
            checkbox.parentElement.classList.toggle('completed')
            // = '33.33%'
            const InputID = checkbox.nextElementSibling.id
            allGoals[InputID].completed = !allGoals[InputID].completed
            completedGoalsCount=Object.values(allGoals).filter((goal) => goal.completed).length
            progressValue.style.width = `${(completedGoalsCount /3)* 100}%`
            progressValue.firstElementChild.innerText = `${completedGoalsCount}/3 Completed`
            localStorage.setItem('allGoals', JSON.stringify(allGoals))
        } else {
            progressBar.classList.add('show-error')
        }
    })
})

inputFields.forEach((input) => {
    input.value = allGoals[input.id].name

    if(allGoals[input.id].completed){
        input.parentElement.classList.add('completed')

    }

    input.addEventListener('focus', () => {
        progressBar.classList.remove('show-error')
    })

    input.addEventListener('input', (e) => {
        if (!allGoals[input.id]) {
            allGoals[input.id] = { name: "" ,
                completed: false
            }
        }
        allGoals[input.id].name = e.target.value
        localStorage.setItem('allGoals', JSON.stringify(allGoals))
    })
})
