
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [33178,-1538714954,-536870912,288788482,-4096];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    function f3(a4) {
FuzzerInjectionPoint(4);
        let v5 = 1216590083;
FuzzerInjectionPoint(5);
        let v6 = -7.117888617586088;
FuzzerInjectionPoint(6);
        const v7 = {};
FuzzerInjectionPoint(7);
        v7.a = v7;
FuzzerInjectionPoint(8);
        function f8() {
FuzzerInjectionPoint(9);
            for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(10);
                function f10() {
FuzzerInjectionPoint(11);
                    return v9;
FuzzerInjectionPoint(12);
                }
FuzzerInjectionPoint(13);
                ({"a":Uint16Array,"f":v5,"h":v6,} = v7);
FuzzerInjectionPoint(14);
                [-6,-14,536870887,3,-9007199254740991,-33148,4294967295,2147483647,58936];
FuzzerInjectionPoint(15);
                [40028,10,-30308,268435456,10,9223372036854775807,1339650615];
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            return f8;
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        const v13 = f8();
FuzzerInjectionPoint(20);
        const v14 = f8();
FuzzerInjectionPoint(21);
        const v15 = { c: v13 };
FuzzerInjectionPoint(22);
        class C18 {

            constructor(a20, a21) {
FuzzerInjectionPoint(24);
                a21.flat(v14);
FuzzerInjectionPoint(25);
            }

        }
FuzzerInjectionPoint(27);
        new C18(Array, v0);
FuzzerInjectionPoint(28);
        return v15[Symbol];
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    return f3();
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f2();
FuzzerInjectionPoint(33);
f2();
FuzzerInjectionPoint(34);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(35);
f2();