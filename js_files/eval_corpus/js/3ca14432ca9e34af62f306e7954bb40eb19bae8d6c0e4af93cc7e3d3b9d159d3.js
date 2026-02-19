
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    const v7 = {

        ["buffer"](a5) {
FuzzerInjectionPoint(7);
            a5.localeCompare(f0, f0);
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    v7.buffer("buffer");
FuzzerInjectionPoint(11);
    const v11 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(12);
    v11[0] = v11;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(17);
new Int16Array();
FuzzerInjectionPoint(18);
new Uint8ClampedArray();
FuzzerInjectionPoint(19);
f1();