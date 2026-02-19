
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4) {
FuzzerInjectionPoint(2);
    class C5 {

    }
FuzzerInjectionPoint(4);
    let v7 = 256;
FuzzerInjectionPoint(5);
    v7++;
FuzzerInjectionPoint(6);
    for (let i11 = 0, i12 = 10;

        (() => {
FuzzerInjectionPoint(8);
            const v13 = i11 < i12;
FuzzerInjectionPoint(9);
            v13 || v13;
FuzzerInjectionPoint(10);
            return v13;
FuzzerInjectionPoint(11);
        })();

        (() => {
FuzzerInjectionPoint(13);
            let v18 = i11++ >= "x2Ik";
FuzzerInjectionPoint(14);
            function F19(a21, a22, a23, a24) {
FuzzerInjectionPoint(15);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            new F19(268435441, C5, Uint16Array, v7);
FuzzerInjectionPoint(18);
            v18++;
FuzzerInjectionPoint(19);
        })()) {
FuzzerInjectionPoint(20);
        v7 instanceof Uint8ClampedArray;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    return v7;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f3();
FuzzerInjectionPoint(25);
const v31 = f3(Uint16Array);
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(27);
f3(v31);