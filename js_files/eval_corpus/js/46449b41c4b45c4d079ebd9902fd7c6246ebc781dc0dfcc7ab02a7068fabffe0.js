
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[216088998,-2,7,4294967297,2];
FuzzerInjectionPoint(2);
[-9007199254740991,16,38132,47278,821070091];
FuzzerInjectionPoint(3);
[1000,129,1073741824];
FuzzerInjectionPoint(4);
class C17 {

    valueOf(a19, a20) {
FuzzerInjectionPoint(6);
        const t5 = this?.constructor;
FuzzerInjectionPoint(7);
        t5();
FuzzerInjectionPoint(8);
        a20 ?? a20;
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
const v24 = new C17();
FuzzerInjectionPoint(12);
function f26(a27, a28, a29) {
FuzzerInjectionPoint(13);
    const t12 = a28.constructor;
FuzzerInjectionPoint(14);
    const v31 = new t12();
FuzzerInjectionPoint(15);
    try { v31.valueOf(a29, C17); } catch (e) {}
FuzzerInjectionPoint(16);
    return -45021n;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v34 = {};
FuzzerInjectionPoint(19);
v34[1000] = v34;
FuzzerInjectionPoint(20);
const v36 = [-1000000.0,0.014234501761067442,111.85240990318448,NaN,1000.0,0.8015664788631287,3.0,1.0,-3.8206199326475705];
FuzzerInjectionPoint(21);
function f37() {
FuzzerInjectionPoint(22);
    function f38(a39) {
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    function f41(a42) {
FuzzerInjectionPoint(25);
        const v43 = f38 != v36;
FuzzerInjectionPoint(26);
        function f44() {
FuzzerInjectionPoint(27);
            for (let v45 = 0; v45 < 5; v45++) {
FuzzerInjectionPoint(28);
                const v46 = v45 | v45;
FuzzerInjectionPoint(29);
                const v47 = %WasmArray();
FuzzerInjectionPoint(30);
                v46 + v46;
FuzzerInjectionPoint(31);
            }
FuzzerInjectionPoint(32);
            return f44;
FuzzerInjectionPoint(33);
        }
FuzzerInjectionPoint(34);
        f44();
FuzzerInjectionPoint(35);
        return v43 ? f38 : v36;
FuzzerInjectionPoint(36);
    }
FuzzerInjectionPoint(37);
    f41();
FuzzerInjectionPoint(38);
    const t36 = f41();
FuzzerInjectionPoint(39);
    t36.toString = f41;
FuzzerInjectionPoint(40);
    const v53 = f38.toLocaleString();
FuzzerInjectionPoint(41);
    ("1073741823").link();
FuzzerInjectionPoint(42);
    try { ("1073741823").split("1073741823", v53); } catch (e) {}
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
const v57 = f37();
FuzzerInjectionPoint(45);
v57 ?? v57;
FuzzerInjectionPoint(46);
f37();
FuzzerInjectionPoint(47);
%OptimizeMaglevOnNextCall(f37);
FuzzerInjectionPoint(48);
f37();
FuzzerInjectionPoint(49);
f26(-45021n, v24);
FuzzerInjectionPoint(50);
f26(12n, C17);
FuzzerInjectionPoint(51);
for (let v63 = 0; v63 < 5; v63++) {
FuzzerInjectionPoint(52);
    let v64 = 0;
FuzzerInjectionPoint(53);
    for (let i = 0; i < 50; i++) {
FuzzerInjectionPoint(54);
        const v65 = { defineProperty: f26, setPrototypeOf: f26 };
FuzzerInjectionPoint(55);
        try { Proxy(); } catch (e) {}
FuzzerInjectionPoint(56);
        v64++;
FuzzerInjectionPoint(57);
        const v69 = v64 < 9;
FuzzerInjectionPoint(58);
        v69 || v69;
FuzzerInjectionPoint(59);
    }
FuzzerInjectionPoint(60);
}