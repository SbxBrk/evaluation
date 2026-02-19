
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
        const v13 = {

            toString(a8, a9, a10, a11) {
FuzzerInjectionPoint(5);
                /[d\011(?:foo)]/dsgiy;
FuzzerInjectionPoint(6);
                return a4;
FuzzerInjectionPoint(7);
            },

        };
FuzzerInjectionPoint(9);
        const v14 = `
FuzzerInjectionPoint(10);
            \`symbol${f3}m\`;
FuzzerInjectionPoint(11);
        `;
FuzzerInjectionPoint(12);
        eval(v14);
FuzzerInjectionPoint(13);
        return f0;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    try { f3(a1, f3, a1); } catch (e) {}
FuzzerInjectionPoint(16);
    return a2;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f0);