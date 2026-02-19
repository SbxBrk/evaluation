
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Set {

}
FuzzerInjectionPoint(3);
function f5(a6) {
FuzzerInjectionPoint(4);
    let v7 = undefined;
FuzzerInjectionPoint(5);
    const v8 = [-865879.4747004735];
FuzzerInjectionPoint(6);
    function f10() {
FuzzerInjectionPoint(7);
        [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(8);
        for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(9);
            ~(v7--);
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        const v18 = {

            ...v8,

            set b(a17) {
FuzzerInjectionPoint(14);
            },

        };
FuzzerInjectionPoint(16);
        v18[0] = v18;
FuzzerInjectionPoint(17);
        Uint8ClampedArray[2];
FuzzerInjectionPoint(18);
        const v22 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(19);
        v22[0] = v22;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    f10();
FuzzerInjectionPoint(22);
    %OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(23);
    f10();
FuzzerInjectionPoint(24);
    const v29 = {

        ["buffer"](a26) {
FuzzerInjectionPoint(26);
            a26.localeCompare(a6);
FuzzerInjectionPoint(27);
        },

    };
FuzzerInjectionPoint(29);
    v29.buffer("buffer");
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f5();
FuzzerInjectionPoint(32);
f5("lUT");