
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4) {
FuzzerInjectionPoint(2);
    const v8 = {

        set a(a6) {
FuzzerInjectionPoint(4);
            a4++;
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    function f9() {
FuzzerInjectionPoint(8);
        return "function";
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v11 = [[-3.368295589687382e+307,f9,"function",-3.368295589687382e+307,a4],160];
FuzzerInjectionPoint(11);
    try { v11.reduceRight(a4); } catch (e) {}
FuzzerInjectionPoint(12);
    return a4;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f3(f3());
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(16);
f3(160);