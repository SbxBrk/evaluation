
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = 50.882385066387315;
FuzzerInjectionPoint(3);
    const v5 = {

        set g(a3) {
FuzzerInjectionPoint(5);
            v1++;
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    return v5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
class C6 {

}
FuzzerInjectionPoint(12);
const v7 = new C6();
FuzzerInjectionPoint(13);
const v9 = [-457.7928473877704,f0,C6,v7];
FuzzerInjectionPoint(14);
const v11 = constructor.constructor;
FuzzerInjectionPoint(15);
try { v11(v9); } catch (e) {}