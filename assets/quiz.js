// Reusable retrieval-practice quiz.
// Usage: <div class="quiz" data-quiz="quizData"></div> where window.quizData =
//   [{ q: "question", options: ["a", "b", "c"], answer: 1, why: "explanation" }, ...]
// The first click on a question locks it and reveals the explanation.
(function () {
	function render(container, questions) {
		let answered = 0;
		let correct = 0;
		const score = document.createElement("p");
		score.className = "score";

		questions.forEach((item, qi) => {
			const block = document.createElement("div");
			block.className = "q";
			const prompt = document.createElement("div");
			prompt.className = "prompt";
			prompt.textContent = `${qi + 1}. ${item.q}`;
			block.appendChild(prompt);

			const buttons = item.options.map((text, oi) => {
				const button = document.createElement("button");
				button.type = "button";
				button.textContent = text;
				button.addEventListener("click", () => {
					if (block.classList.contains("done")) return;
					block.classList.add("done");
					answered++;
					if (oi === item.answer) correct++;
					buttons.forEach((b, bi) => {
						b.disabled = true;
						if (bi === item.answer) b.classList.add("right");
						else if (bi === oi) b.classList.add("wrong");
					});
					score.textContent =
						answered === questions.length
							? `Score: ${correct} / ${questions.length}. Retry tomorrow without rereading the lesson; that delay is what builds retention.`
							: `${answered} of ${questions.length} answered`;
				});
				block.appendChild(button);
				return button;
			});

			const why = document.createElement("div");
			why.className = "why";
			why.innerHTML = item.why;
			block.appendChild(why);
			container.appendChild(block);
		});
		container.appendChild(score);
	}

	document.querySelectorAll("[data-quiz]").forEach((el) => {
		const data = window[el.dataset.quiz];
		if (Array.isArray(data)) render(el, data);
	});
})();
