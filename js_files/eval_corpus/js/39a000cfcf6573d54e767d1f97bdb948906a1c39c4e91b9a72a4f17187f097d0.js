
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(2);
    a6.trimStart();
FuzzerInjectionPoint(3);
    const v14 = {

        p(a9) {
FuzzerInjectionPoint(5);
            return a4;
FuzzerInjectionPoint(6);
        },

        m(a11, a12) {
FuzzerInjectionPoint(8);
            const v13 = { 5: a6 };
FuzzerInjectionPoint(9);
            return f3;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    return "536870889";
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v15 = f3("boolean", "bigint", "bigint");
FuzzerInjectionPoint(15);
f3("boolean", "boolean", "536870889");
FuzzerInjectionPoint(16);
class C17 {

    constructor(a19, a20, a21, a22) {
FuzzerInjectionPoint(18);
        %OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(19);
        f3(new.target, "536870889", "bigint");
FuzzerInjectionPoint(20);
    }

}
FuzzerInjectionPoint(22);
new C17("536870889", "536870889", v15, "536870889");