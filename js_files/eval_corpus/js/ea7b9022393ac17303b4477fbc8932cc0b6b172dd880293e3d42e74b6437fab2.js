
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.f = -44154;
FuzzerInjectionPoint(4);
    this.f = -44154;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F3(-2147483647, 2144153544);
FuzzerInjectionPoint(7);
new F3(-2147483647, 2144153544);
FuzzerInjectionPoint(8);
new F3(-44154, 2144153544);
FuzzerInjectionPoint(9);
new Date();
FuzzerInjectionPoint(10);
function f16() {
FuzzerInjectionPoint(11);
    function f18(a19, a20, a21) {
FuzzerInjectionPoint(12);
        let v22 = 16;
FuzzerInjectionPoint(13);
        v22--;
FuzzerInjectionPoint(14);
        class C24 {

            static [512] = v22;

        }
FuzzerInjectionPoint(17);
        return v22;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    const v29 = new ArrayBuffer(7, { maxByteLength: 16 });
FuzzerInjectionPoint(20);
    const v31 = new Uint8Array(v29);
FuzzerInjectionPoint(21);
    v31[2];
FuzzerInjectionPoint(22);
    f18();
FuzzerInjectionPoint(23);
    f18(f16, f16, f18);
FuzzerInjectionPoint(24);
    const v36 = { a: 2455, a: -163530867 };
FuzzerInjectionPoint(25);
    const v37 = [f16,f16,f16,f16];
FuzzerInjectionPoint(26);
    function F38(a40) {
FuzzerInjectionPoint(27);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(28);
        this.d = v37;
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    return f18;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f16();
FuzzerInjectionPoint(33);
f16();
FuzzerInjectionPoint(34);
const v45 = { a: -4294967295, a: -163530867 };
FuzzerInjectionPoint(35);
%OptimizeMaglevOnNextCall(f16);
FuzzerInjectionPoint(36);
f16();