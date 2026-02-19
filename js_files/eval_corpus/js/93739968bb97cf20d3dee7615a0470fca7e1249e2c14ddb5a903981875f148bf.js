
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
new WeakSet();
FuzzerInjectionPoint(3);
function F7(a9, a10, a11, a12) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    this.a = a9;
FuzzerInjectionPoint(6);
    this.f = a12;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f13() {
FuzzerInjectionPoint(9);
    const v14 = [536870912,4];
FuzzerInjectionPoint(10);
    for (let i17 = 0, i18 = 10;

        (() => {
FuzzerInjectionPoint(12);
            [4,268435456,-61038];
FuzzerInjectionPoint(13);
            [0,-536870912,1462516238,9223372036854775807,-4294967297,-9007199254740992,-51783166];
FuzzerInjectionPoint(14);
            [15,-65535,4,-36867];
FuzzerInjectionPoint(15);
            i18 !== i18;
FuzzerInjectionPoint(16);
            const v26 = i17 !== i17;
FuzzerInjectionPoint(17);
            v26 && v26;
FuzzerInjectionPoint(18);
            return i17;
FuzzerInjectionPoint(19);
        })();

        ) {
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    v14 ?? v14;
FuzzerInjectionPoint(23);
    return f13;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f13();
FuzzerInjectionPoint(26);
f13();
FuzzerInjectionPoint(27);
%OptimizeMaglevOnNextCall(f13);
FuzzerInjectionPoint(28);
f13();