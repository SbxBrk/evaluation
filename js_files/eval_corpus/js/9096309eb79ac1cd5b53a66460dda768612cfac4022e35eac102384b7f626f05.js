
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = {

        get b() {
FuzzerInjectionPoint(4);
            return f0;
FuzzerInjectionPoint(5);
        },

        d: 0.49564533636201014,

    };
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
const v7 = /9[\ca]/dgy;
FuzzerInjectionPoint(13);
class C8 extends Set {

    [v7] = v7;

}
FuzzerInjectionPoint(16);
new C8();
FuzzerInjectionPoint(17);
new C8();