
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v2 = "string";
FuzzerInjectionPoint(3);
    v2[3];
FuzzerInjectionPoint(4);
    const t2 = "8TXL";
FuzzerInjectionPoint(5);
    t2.h = "8TXL";
FuzzerInjectionPoint(6);
    let v5 = new WebAssembly.Memory({ initial: 3, maximum: 44738, address: 'i32' });
FuzzerInjectionPoint(7);
    let v6;
FuzzerInjectionPoint(8);
    try { v6 = v5.grow(645853219); } catch (e) {}
FuzzerInjectionPoint(9);
    v2 &= v2;
FuzzerInjectionPoint(10);
    const v9 = {

        p(a8) {
FuzzerInjectionPoint(12);
            return f0;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    return v6;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
function f10(a11, a12, a13) {
FuzzerInjectionPoint(18);
    let v14;
FuzzerInjectionPoint(19);
    try { v14 = a11(); } catch (e) {}
FuzzerInjectionPoint(20);
    new f0();
FuzzerInjectionPoint(21);
    function F16(a18, a19) {
FuzzerInjectionPoint(22);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    const v20 = new F16();
FuzzerInjectionPoint(25);
    v20.c = v20;
FuzzerInjectionPoint(26);
    a11.g = a11;
FuzzerInjectionPoint(27);
    return v14;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f10(f10);
FuzzerInjectionPoint(30);
%OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(31);
f10(f10);