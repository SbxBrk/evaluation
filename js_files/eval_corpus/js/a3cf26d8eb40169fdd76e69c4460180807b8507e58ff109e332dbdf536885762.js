
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    let v2 = 50.882385066387315;
FuzzerInjectionPoint(3);
    const v6 = {

        set g(a4) {
FuzzerInjectionPoint(5);
            v2++;
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    return f1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v8 = [-457.7928473877704,f1,Symbol];
FuzzerInjectionPoint(11);
const v10 = constructor.constructor;
FuzzerInjectionPoint(12);
try { v10(v8); } catch (e) {}