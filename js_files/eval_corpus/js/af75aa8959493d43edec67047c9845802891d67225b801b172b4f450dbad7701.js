
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    return -1e-15;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(7);
    new Uint8ClampedArray();
FuzzerInjectionPoint(8);
    const v12 = 3.0 ?? a7;
FuzzerInjectionPoint(9);
    for (let i16 = 0, i17 = 10; i16 < i17; i17--) {
FuzzerInjectionPoint(10);
        Reflect.construct(f4, [Reflect]);
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const t11 = "maxByteLength";
FuzzerInjectionPoint(13);
    t11[11] = a8;
FuzzerInjectionPoint(14);
    function F27(a29, a30, a31, a32) {
FuzzerInjectionPoint(15);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(16);
        this.g = v12;
FuzzerInjectionPoint(17);
        this.e = a32;
FuzzerInjectionPoint(18);
        this.h = a31;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    new F27(-777274987, 1.0, v12);
FuzzerInjectionPoint(21);
    new F27(C3, -1e-15, 3.0);
FuzzerInjectionPoint(22);
    new F27(C3, a7, 1.0);
FuzzerInjectionPoint(23);
    const v36 = a7--;
FuzzerInjectionPoint(24);
    class C39 {

        static {
FuzzerInjectionPoint(26);
            Number(this);
FuzzerInjectionPoint(27);
            %PrepareFunctionForOptimization(Number);
FuzzerInjectionPoint(28);
            Number(this);
FuzzerInjectionPoint(29);
            Number(this, Uint8ClampedArray, v36);
FuzzerInjectionPoint(30);
            Number(this);
FuzzerInjectionPoint(31);
            C39[2629654371] = false;
FuzzerInjectionPoint(32);
            for (const v45 in this) {
FuzzerInjectionPoint(33);
                const v46 = v45.split;
FuzzerInjectionPoint(34);
                try { v46(); } catch (e) {}
FuzzerInjectionPoint(35);
            }
FuzzerInjectionPoint(36);
        }

    }
FuzzerInjectionPoint(38);
    return f4;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
f6(f6, f4, C3);
FuzzerInjectionPoint(41);
f6();
FuzzerInjectionPoint(42);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(43);
f6();