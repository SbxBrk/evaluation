
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    class C4 {

    }

    for (let v5 = 0; v5 < 5; v5++) {

        v5 | v5;

        2n << 2n;

        const v9 = {};

        let v10;

        try { v10 = v9(); } catch (e) {}

        ("undefined").trimStart();

        const v13 = ("undefined").isWellFormed();

        try {

        const t0 = "undefined";

        t0(v10, f0, a1, v13);

        } catch (e) {}

        function f15(a16, a17, a18) {

            return f15;

        }

        typeof C4 === "undefined";

    }

    return a2;

}

const v25 = new Worker(f0, { type: "function" });

v25.getMessage(v25);