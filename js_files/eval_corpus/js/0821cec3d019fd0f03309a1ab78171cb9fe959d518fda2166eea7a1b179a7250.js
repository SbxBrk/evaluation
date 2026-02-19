
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v3 = [11,-46062,11,8402];
FuzzerInjectionPoint(3);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(4);
        v4 >> v4;
FuzzerInjectionPoint(5);
        const v6 = v3[v4];
FuzzerInjectionPoint(6);
        v6 === v6;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    let v8 = -4294967295;
FuzzerInjectionPoint(9);
    v8--;
FuzzerInjectionPoint(10);
    function f10(a11) {
FuzzerInjectionPoint(11);
        const v14 = {

            set b(a13) {
FuzzerInjectionPoint(13);
                Uint8ClampedArray.c = a11;
FuzzerInjectionPoint(14);
            },

        };
FuzzerInjectionPoint(16);
        return v8;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    f10(v8);
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f2(undefined, Uint8Array);
FuzzerInjectionPoint(21);
f2();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(23);
f2();