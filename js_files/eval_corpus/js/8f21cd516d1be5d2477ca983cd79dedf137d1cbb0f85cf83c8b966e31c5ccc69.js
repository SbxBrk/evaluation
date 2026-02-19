
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [55372,-1698819828,-2];
FuzzerInjectionPoint(3);
    function F2() {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    F2.constructor;
FuzzerInjectionPoint(7);
    const v5 = /a(?!bbb|bb)c*/udi;
FuzzerInjectionPoint(8);
    function f6() {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(11);
        const v8 = v1[v7];
FuzzerInjectionPoint(12);
        class C10 {

        }
FuzzerInjectionPoint(14);
        class C11 {

        }
FuzzerInjectionPoint(16);
        -820951.1312244651 instanceof C10;
FuzzerInjectionPoint(17);
        function f15() {
FuzzerInjectionPoint(18);
            class C16 {

            }
FuzzerInjectionPoint(20);
            ~(C16 instanceof Int8Array);
FuzzerInjectionPoint(21);
            new Int32Array();
FuzzerInjectionPoint(22);
            return C16;
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
        f15();
FuzzerInjectionPoint(25);
        f15();
FuzzerInjectionPoint(26);
        v8 || v8;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    function f23(a24) {
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    Object.defineProperty(v5, "g", { enumerable: true, get: f6, set: f23 });
FuzzerInjectionPoint(31);
    return v1;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
f0();
FuzzerInjectionPoint(34);
f0();
FuzzerInjectionPoint(35);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(36);
f0();