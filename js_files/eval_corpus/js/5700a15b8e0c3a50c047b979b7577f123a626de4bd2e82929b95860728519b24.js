
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

function f1() {

    function f2(a3, a4, a5) {

        function f6() {

            const v8 = [f6];

            ["MIN_VALUE",new.target,"2"];

            ["MIN_VALUE",new.target,v8];

            return a4;

        }

        for (let v13 = 0; v13 < 5; v13++) {

            ("p").search(f6);

        }

        return f2;

    }

    const v19 = new Worker(f2, { type: "function" });

    v19.getMessage();

    return "function";

}

C0.constructor = f1;

const t20 = C0.constructor;

t20();