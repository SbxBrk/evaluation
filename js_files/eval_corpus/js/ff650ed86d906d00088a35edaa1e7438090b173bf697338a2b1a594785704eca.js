
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        return { [Float32Array]: Set };
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(6);
    f4();
FuzzerInjectionPoint(7);
    const v7 = `
FuzzerInjectionPoint(8);
        const v12 = {

            [undefined](a10, a11) {
FuzzerInjectionPoint(10);
            },

        };
FuzzerInjectionPoint(12);
        function f13(a14, a15) {
FuzzerInjectionPoint(13);
            return a15;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
    `;
FuzzerInjectionPoint(16);
    eval(v7);
FuzzerInjectionPoint(17);
    return f2;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f2();
FuzzerInjectionPoint(20);
f2();