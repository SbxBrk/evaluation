
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = {};
FuzzerInjectionPoint(5);
function f2() {
FuzzerInjectionPoint(6);
    const v4 = {

        ...v1,

        get b() {
FuzzerInjectionPoint(9);
            return f0;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    return v4;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
class C5 extends f2 {

}
FuzzerInjectionPoint(16);
const v6 = new C5();
FuzzerInjectionPoint(17);
v6.d = v6;
FuzzerInjectionPoint(18);
const v8 = ({}).constructor;
FuzzerInjectionPoint(19);
v8.defineProperties(v8, v6);