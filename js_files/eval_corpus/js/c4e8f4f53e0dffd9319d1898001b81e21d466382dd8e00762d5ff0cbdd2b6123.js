
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8ClampedArray();
FuzzerInjectionPoint(2);
const v5 = new Uint8Array();
FuzzerInjectionPoint(3);
function f6(a7) {
FuzzerInjectionPoint(4);
    const v8 = v5[809];
FuzzerInjectionPoint(5);
    let v9;
FuzzerInjectionPoint(6);
    try { v9 = v8(v8, v8, 809, f6, a7, Int8Array); } catch (e) {}
FuzzerInjectionPoint(7);
    v9 ?? v9;
FuzzerInjectionPoint(8);
    new BigInt64Array();
FuzzerInjectionPoint(9);
    for (const v16 in "toTimeString") {
FuzzerInjectionPoint(10);
        function F17(a19, a20, a21) {
FuzzerInjectionPoint(11);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
            268435441 >>> a21;
FuzzerInjectionPoint(13);
            a7 % a21;
FuzzerInjectionPoint(14);
            this.h = a21;
FuzzerInjectionPoint(15);
            this.f = v16;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        new F17();
FuzzerInjectionPoint(18);
        new F17("toTimeString");
FuzzerInjectionPoint(19);
        new F17("undefined", 256, 256);
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    v9 ?? v9;
FuzzerInjectionPoint(22);
    class C29 {

    }
FuzzerInjectionPoint(24);
    function f31() {
FuzzerInjectionPoint(25);
        for (let v32 = 0; v32 < 5; v32++) {
FuzzerInjectionPoint(26);
        }
FuzzerInjectionPoint(27);
        return f31;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    f31();
FuzzerInjectionPoint(30);
    this[10] = v1;
FuzzerInjectionPoint(31);
    return 256;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
const v34 = f6(809);
FuzzerInjectionPoint(34);
f6();
FuzzerInjectionPoint(35);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(36);
f6(v34);