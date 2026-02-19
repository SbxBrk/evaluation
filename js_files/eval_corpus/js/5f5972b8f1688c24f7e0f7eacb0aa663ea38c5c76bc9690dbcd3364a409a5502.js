
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2.2250738585072014e-308,4.0];
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    a3--;
FuzzerInjectionPoint(4);
    a4++;
FuzzerInjectionPoint(5);
    class C8 {

    }
FuzzerInjectionPoint(7);
    try { C8(); } catch (e) {}
FuzzerInjectionPoint(8);
    function f10() {
FuzzerInjectionPoint(9);
        return v0.filter(f10, C8);
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f10.c = f10;
FuzzerInjectionPoint(12);
    C8.valueOf = f10;
FuzzerInjectionPoint(13);
    let v12 = 16;
FuzzerInjectionPoint(14);
    const v13 = v12--;
FuzzerInjectionPoint(15);
    const v16 = new Uint8Array(3485);
FuzzerInjectionPoint(16);
    const v17 = v16.fill;
FuzzerInjectionPoint(17);
    v17.length = v17;
FuzzerInjectionPoint(18);
    4096n << 4096n;
FuzzerInjectionPoint(19);
    return 4096n;
FuzzerInjectionPoint(20);
    -v13;
FuzzerInjectionPoint(21);
    class C21 {

        static [512] = v12;

    }
FuzzerInjectionPoint(24);
    return v17;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f2();
FuzzerInjectionPoint(27);
const v23 = f2();
FuzzerInjectionPoint(28);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(29);
f2(v0, 512, v23);