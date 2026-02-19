
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f5() {
FuzzerInjectionPoint(3);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(4);
            const v7 = [1371822476,9007199254740991,65537,-15,268435456,-1050694879,-4294967295];
FuzzerInjectionPoint(5);
            v7.toString = f5;
FuzzerInjectionPoint(6);
            function f8() {
FuzzerInjectionPoint(7);
                let v9 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(8);
                for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(9);
                    v9[v10];
FuzzerInjectionPoint(10);
                    v9 = v7;
FuzzerInjectionPoint(11);
                }
FuzzerInjectionPoint(12);
                return v9;
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            const v12 = f8();
FuzzerInjectionPoint(15);
            v12[Symbol.toPrimitive] = Date;
FuzzerInjectionPoint(16);
            v12.e = v12;
FuzzerInjectionPoint(17);
            %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(18);
            const v15 = [-9007199254740992,-46248,-1896482523,-50735,2147483649,-13,1414551380];
FuzzerInjectionPoint(19);
            function f16() {
FuzzerInjectionPoint(20);
            }
FuzzerInjectionPoint(21);
            Object.defineProperty(v15, "maximumSignificantDigits", { enumerable: true, get: f16 });
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
        return f1;
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    f5();
FuzzerInjectionPoint(26);
    return Date;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
const v18 = f1();
FuzzerInjectionPoint(29);
f1(v18, Date, f1);
FuzzerInjectionPoint(30);
f1(Date, Date, v18);
FuzzerInjectionPoint(31);