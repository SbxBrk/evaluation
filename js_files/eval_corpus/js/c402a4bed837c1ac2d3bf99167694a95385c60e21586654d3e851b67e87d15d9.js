
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = {};
FuzzerInjectionPoint(3);
    const v5 = v4.toString(a1, v4, v4);
FuzzerInjectionPoint(4);
    const v6 = v5.concat(v5);
FuzzerInjectionPoint(5);
    new BigInt64Array(a3, a2, a1);
FuzzerInjectionPoint(6);
    ~v6;
FuzzerInjectionPoint(7);
    const v12 = Math.pow(-9007199254740991, f0);
FuzzerInjectionPoint(8);
    function f13(a14, a15, a16) {
FuzzerInjectionPoint(9);
        const v17 = { ...f13 };
FuzzerInjectionPoint(10);
        return v12;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    function f18(a19, a20, a21) {
FuzzerInjectionPoint(13);
        return a3;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(f18);
FuzzerInjectionPoint(16);
    function f22(a23, a24, a25, a26) {
FuzzerInjectionPoint(17);
        return ([-1000000.0,-892.008044155704,0.5268205679540252,0.8181032004467159,854.2557257679302,-2.220446049250313e-16,1.0,-485.23640700516717,Infinity]).reduce(f22);
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    function F29(a31, a32) {
FuzzerInjectionPoint(20);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    function f33() {
FuzzerInjectionPoint(23);
        [4294967296,F29];
FuzzerInjectionPoint(24);
        return f0;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    f33();
FuzzerInjectionPoint(27);
    return f0;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f0();
FuzzerInjectionPoint(30);
f0();
FuzzerInjectionPoint(31);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(32);
f0();
FuzzerInjectionPoint(33);