
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    function f2(a3) {
FuzzerInjectionPoint(4);
        return {};
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v5 = f2();
FuzzerInjectionPoint(7);
    function F6(a8, a9, a10, a11) {
FuzzerInjectionPoint(8);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v12 = new F6();
FuzzerInjectionPoint(11);
    const v13 = [v12,v12,v12,v12,v12];
FuzzerInjectionPoint(12);
    let v14 = 4096;
FuzzerInjectionPoint(13);
    v14++;
FuzzerInjectionPoint(14);
    function f16() {
FuzzerInjectionPoint(15);
        class C17 {

        }
FuzzerInjectionPoint(17);
        for (const v18 in C17) {
FuzzerInjectionPoint(18);
            C17[v18] /= v14;
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        return C17;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    f16();
FuzzerInjectionPoint(23);
    [v13,v12,f2,v5,F6];
FuzzerInjectionPoint(24);
    for (let v21 = 0; v21 < 5; v21++) {
FuzzerInjectionPoint(25);
        v1[v21];
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    return f0;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f0();
FuzzerInjectionPoint(30);
f0();
FuzzerInjectionPoint(31);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(32);
f0();