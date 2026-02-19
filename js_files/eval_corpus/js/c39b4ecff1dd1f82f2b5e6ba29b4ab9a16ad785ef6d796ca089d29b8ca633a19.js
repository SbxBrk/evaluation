
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4(a5) {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f4.d = Symbol;
FuzzerInjectionPoint(7);
let v6 = 5;
FuzzerInjectionPoint(8);
function f7() {
FuzzerInjectionPoint(9);
    const v8 = { maxByteLength: v6 };
FuzzerInjectionPoint(10);
    let v10 = undefined >>> undefined;
FuzzerInjectionPoint(11);
    function f11() {
FuzzerInjectionPoint(12);
        return Symbol;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    class C12 extends f11 {

    }
FuzzerInjectionPoint(16);
    C12.e = f0;
FuzzerInjectionPoint(17);
    C12.e = C12;
FuzzerInjectionPoint(18);
    v10++;
FuzzerInjectionPoint(19);
    const v14 = f4(f4);
FuzzerInjectionPoint(20);
    function f15() {
FuzzerInjectionPoint(21);
        for (const v16 in f4) {
FuzzerInjectionPoint(22);
            v14[v16];
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
        return v6;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    try { f15(); } catch (e) {}
FuzzerInjectionPoint(27);
    v6 = v10;
FuzzerInjectionPoint(28);
    return v8;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f7();
FuzzerInjectionPoint(31);
f7();
FuzzerInjectionPoint(32);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(33);
f7();