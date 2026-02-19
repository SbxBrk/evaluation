
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = [33178,-1538714954,-536870912,288788482,-4096];
FuzzerInjectionPoint(3);
    let v4 = 16;
FuzzerInjectionPoint(4);
    let v5 = 0.36000097874868464;
FuzzerInjectionPoint(5);
    const v6 = {};
FuzzerInjectionPoint(6);
    function f7() {
FuzzerInjectionPoint(7);
        for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(8);
            function f9() {
FuzzerInjectionPoint(9);
                return v8;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            ({"a":Uint16Array,"f":v4,"h":v5,} = v6);
FuzzerInjectionPoint(12);
            [-6,-14,536870887,3,-9007199254740991,-33148,4294967295,2147483647,58936];
FuzzerInjectionPoint(13);
            [40028,10,-30308,268435456,10,9223372036854775807,1339650615];
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        return f7;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f7();
FuzzerInjectionPoint(18);
    f7();
FuzzerInjectionPoint(19);
    class C15 {

        constructor(a17, a18) {
FuzzerInjectionPoint(21);
            a18.flat();
FuzzerInjectionPoint(22);
        }

    }
FuzzerInjectionPoint(24);
    new C15(Array, v2);
FuzzerInjectionPoint(25);
    return v2;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f0(f0());
FuzzerInjectionPoint(28);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(29);
f0(f0);