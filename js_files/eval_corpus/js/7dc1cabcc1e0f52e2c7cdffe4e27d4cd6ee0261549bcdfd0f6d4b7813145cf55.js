
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
v1[1000] = v1;
FuzzerInjectionPoint(3);
const v3 = [-1000000.0,0.014234501761067442,111.85240990318448,NaN,1000.0,0.8015664788631287,3.0,1.0,-3.8206199326475705];
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    function f5(a6) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    function f8(a9) {
FuzzerInjectionPoint(8);
        const v10 = f5 != v3;
FuzzerInjectionPoint(9);
        function f11() {
FuzzerInjectionPoint(10);
            for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(11);
                const v13 = v12 | v12;
FuzzerInjectionPoint(12);
                const v14 = %WasmArray();
FuzzerInjectionPoint(13);
                v13 + v13;
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            return f11;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        f11();
FuzzerInjectionPoint(18);
        return v10 ? f5 : v3;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    f8();
FuzzerInjectionPoint(21);
    const t19 = f8();
FuzzerInjectionPoint(22);
    t19.toString = f8;
FuzzerInjectionPoint(23);
    const v20 = f5.toLocaleString();
FuzzerInjectionPoint(24);
    ("1073741823").link();
FuzzerInjectionPoint(25);
    try { ("1073741823").split("1073741823", v20); } catch (e) {}
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
const v24 = f4();
FuzzerInjectionPoint(28);
v24 ?? v24;
FuzzerInjectionPoint(29);
f4();
FuzzerInjectionPoint(30);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(31);
f4();
FuzzerInjectionPoint(32);