
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = undefined;
FuzzerInjectionPoint(2);
v0 = {};
FuzzerInjectionPoint(3);
function f3(a4) {

    function f5() {
FuzzerInjectionPoint(5);
        const v8 = new Int16Array(2891);

        for (const v9 in v8) {

        }

    }
FuzzerInjectionPoint(9);
    a4.toString = f5;

    const v12 = Array(122);
FuzzerInjectionPoint(11);
    v12.fill(f3);

    ({ __proto__: v12 }).toLocaleString();

}

f3(f3);