
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
class C2 {

    static {
FuzzerInjectionPoint(4);
        const v7 = {};
FuzzerInjectionPoint(5);
        const v8 = { execution: "async", type: "major" };
FuzzerInjectionPoint(6);
        gc();
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
new C2();
FuzzerInjectionPoint(10);
const v11 = [-865879.4747004735];
FuzzerInjectionPoint(11);
function f12() {
FuzzerInjectionPoint(12);
    const v13 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(13);
    for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(14);
        [v13];
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    const v20 = {

        a: -4294967295,

        ...v11,

        set b(a19) {
FuzzerInjectionPoint(20);
        },

    };
FuzzerInjectionPoint(22);
    v20[0] = v20;
FuzzerInjectionPoint(23);
    const v22 = new Uint8ClampedArray();
FuzzerInjectionPoint(24);
    v22[0] = v22;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f12();
FuzzerInjectionPoint(27);
f12();
FuzzerInjectionPoint(28);
%OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(29);
f12();