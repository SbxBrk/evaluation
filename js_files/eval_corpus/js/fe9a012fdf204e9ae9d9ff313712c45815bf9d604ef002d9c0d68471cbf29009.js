
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = `
FuzzerInjectionPoint(2);
    const v3 = this.d8;
FuzzerInjectionPoint(3);
    v3.a = v3;
FuzzerInjectionPoint(4);
    const v4 = v3.debugger;
FuzzerInjectionPoint(5);
    try { v4.enable(); } catch (e) {}
FuzzerInjectionPoint(6);
    function f6() {
FuzzerInjectionPoint(7);
        return {};
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f6();
FuzzerInjectionPoint(10);
    function f9(a10) {
FuzzerInjectionPoint(11);
        const v12 = Array(v3);
FuzzerInjectionPoint(12);
        v12.fill();
FuzzerInjectionPoint(13);
        /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(14);
        [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(15);
        const v16 = { __proto__: v12 };
FuzzerInjectionPoint(16);
        return v16.match(v16);
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    const t17 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(19);
    t17[9] = Int16Array;
FuzzerInjectionPoint(20);
    d8.d = d8;
FuzzerInjectionPoint(21);
    const v21 = d8.promise;
FuzzerInjectionPoint(22);
    const v22 = v21.propertyIsEnumerable();
FuzzerInjectionPoint(23);
    let v23;
FuzzerInjectionPoint(24);
    try { v23 = v21.setHooks(v22, f6); } catch (e) {}
FuzzerInjectionPoint(25);
    v23 ?? v23;
FuzzerInjectionPoint(26);
    const v25 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(27);
    class C26 {

    }
FuzzerInjectionPoint(29);
    const v27 = {};
FuzzerInjectionPoint(30);
    v27.e = v27;
FuzzerInjectionPoint(31);
    class C28 {

    }
FuzzerInjectionPoint(33);
    v25[v25] = undefined;
FuzzerInjectionPoint(34);
`;
FuzzerInjectionPoint(35);
eval(v1);