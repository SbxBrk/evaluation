
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(4);
        const v9 = [-1e-15,-139382.85267771594,8.233850955370339e+307,-Infinity,0.15295472516500008,605.2416962524546,-1.0];
FuzzerInjectionPoint(5);
        function f10() {
FuzzerInjectionPoint(6);
            const v14 = {

                lastIndexOf(a12) {
FuzzerInjectionPoint(8);
                    a12.arguments;
FuzzerInjectionPoint(9);
                    return a3;
FuzzerInjectionPoint(10);
                },

            };
FuzzerInjectionPoint(12);
            return v14.lastIndexOf(f10);
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        return f10(v9);
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f5();
FuzzerInjectionPoint(17);
    f5();
FuzzerInjectionPoint(18);
    %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(19);
    f5();
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
new F0();