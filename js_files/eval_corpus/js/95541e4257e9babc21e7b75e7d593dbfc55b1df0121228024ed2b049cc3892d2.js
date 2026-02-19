
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = new Uint32Array(f0, Uint32Array, f0);
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
        return v2;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v6 = new Uint8ClampedArray(6);
FuzzerInjectionPoint(7);
    const v7 = v6[5];
FuzzerInjectionPoint(8);
    const v8 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(9);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(10);
        const v11 = new Float32Array();
FuzzerInjectionPoint(11);
        class C12 {

        }
FuzzerInjectionPoint(13);
        function f13() {
FuzzerInjectionPoint(14);
            return f0;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        function f14(a15, a16) {
FuzzerInjectionPoint(17);
            return f0;
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        f14(v11);
FuzzerInjectionPoint(20);
        v8[v9];
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    function f19(a20) {
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    f19(v7);
FuzzerInjectionPoint(25);
    function f22() {
FuzzerInjectionPoint(26);
        return f3;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    f22();
FuzzerInjectionPoint(29);
    return f0;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f0();
FuzzerInjectionPoint(32);
f0();
FuzzerInjectionPoint(33);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(34);
f0();