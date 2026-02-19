
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    const v3 = [-1450671709,-9007199254740992];
FuzzerInjectionPoint(5);
    const v4 = [-4096,-1688731618,228650028,1539622838,-38556,-7];
FuzzerInjectionPoint(6);
    let v5 = [null,v3];
FuzzerInjectionPoint(7);
    v4.indexOf(v5--);
FuzzerInjectionPoint(8);
    for (const v9 in 10) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return v3;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);