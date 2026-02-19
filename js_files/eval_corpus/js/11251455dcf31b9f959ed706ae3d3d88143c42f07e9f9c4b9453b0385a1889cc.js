
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C9 extends F3 {

    constructor(a11, a12, a13) {
FuzzerInjectionPoint(6);
        const v21 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(7);
        const v22 = { ...v21 };
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
function f27() {
FuzzerInjectionPoint(11);
    const v31 = {

        3735770665: -663532.7850352083,

        ..."replace",

        get a() {
FuzzerInjectionPoint(15);
            return 1347059901;
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    return v31;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f27();
FuzzerInjectionPoint(21);
f27();
FuzzerInjectionPoint(22);
new Int8Array(1347059901);
FuzzerInjectionPoint(23);
f27();