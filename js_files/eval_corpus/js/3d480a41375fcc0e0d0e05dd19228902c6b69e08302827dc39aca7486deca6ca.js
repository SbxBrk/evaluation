
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = undefined;
FuzzerInjectionPoint(2);
const v1 = [-865879.4747004735];
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    const v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(6);
        v6 * v6;
FuzzerInjectionPoint(7);
        const v8 = v6 - v6;
FuzzerInjectionPoint(8);
        v8 - v8;
FuzzerInjectionPoint(9);
        -v5[v6];
FuzzerInjectionPoint(10);
        ~(v0--);
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    function f14(a15) {
FuzzerInjectionPoint(13);
        const v18 = {

            ...v1,

            set b(a17) {
FuzzerInjectionPoint(16);
            },

        };
FuzzerInjectionPoint(18);
        v18[0] = v18;
FuzzerInjectionPoint(19);
        return v18;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    f14();
FuzzerInjectionPoint(22);
    const v21 = new Uint8ClampedArray(Float32Array);
FuzzerInjectionPoint(23);
    v21[2];
FuzzerInjectionPoint(24);
    const v24 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(25);
    v24[0] = v24;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f3();
FuzzerInjectionPoint(28);
f3();
FuzzerInjectionPoint(29);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(30);
f3();