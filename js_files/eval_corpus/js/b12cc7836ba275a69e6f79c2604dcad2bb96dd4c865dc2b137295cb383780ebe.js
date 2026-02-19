
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v1 = [-4.0,0.0,4.0,0.8190157250251869,1.0];
FuzzerInjectionPoint(3);
const v2 = [-8.587891802600085,-1.7976931348623157e+308,5.0,2.220446049250313e-16,0.23358012638318326,5.0,-Infinity,5.0,-1.5067385525233141e+307];
FuzzerInjectionPoint(4);
const v3 = [57.44085128491497,-1.7976931348623157e+308,-6.642810644304418,4.0];
FuzzerInjectionPoint(5);
function f4(a5, a6) {
FuzzerInjectionPoint(6);
    try { a5.every(v1); } catch (e) {}
FuzzerInjectionPoint(7);
    const v18 = {

        g: v1,

        e: a5,

        h: a5,

        [a6]: v0,

        __proto__: a5,

        set f(a9) {
FuzzerInjectionPoint(14);
            super.g;
FuzzerInjectionPoint(15);
            v1.valueOf = a9;
FuzzerInjectionPoint(16);
            super[v3] = a5;
FuzzerInjectionPoint(17);
            const t3 = {};
FuzzerInjectionPoint(18);
            t3.d = v1;
FuzzerInjectionPoint(19);
            const v15 = {};
FuzzerInjectionPoint(20);
            v15.d = v1;
FuzzerInjectionPoint(21);
            v15.a = "1559135657";
FuzzerInjectionPoint(22);
            const v16 = {};
FuzzerInjectionPoint(23);
            v16.d = v1;
FuzzerInjectionPoint(24);
            v16.a = "1559135657";
FuzzerInjectionPoint(25);
            v16.g = "128";
FuzzerInjectionPoint(26);
            const v17 = {};
FuzzerInjectionPoint(27);
            v17.d = v1;
FuzzerInjectionPoint(28);
            v17.a = "1559135657";
FuzzerInjectionPoint(29);
            v17.g = v3;
FuzzerInjectionPoint(30);
        },

    };
FuzzerInjectionPoint(32);
    return v18;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
f4(v3, v3);
FuzzerInjectionPoint(35);
f4(v2, v3);
FuzzerInjectionPoint(36);
try {
FuzzerInjectionPoint(37);
    v1.join("unshift");
FuzzerInjectionPoint(38);
} catch(e23) {
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
const v24 = f4(v2, v3);
FuzzerInjectionPoint(41);
v24.f = v24;
FuzzerInjectionPoint(42);
[2.0,1000000000.0,5.0,0.3775680068810634,-8.127577515407864e+307];
FuzzerInjectionPoint(43);
const v26 = [-3.0];
FuzzerInjectionPoint(44);
[-1.0097035044128114e+308,Infinity,-3.0,2.220446049250313e-16,0.918319738526991,-2.2250738585072014e-308];
FuzzerInjectionPoint(45);
13n * 13n;
FuzzerInjectionPoint(46);
const v33 = v26.__proto__;
FuzzerInjectionPoint(47);
f4(v33, -2147483648n);
FuzzerInjectionPoint(48);
%PrepareFunctionForOptimization(f4);
FuzzerInjectionPoint(49);
f4(v33, -2147483648n);
FuzzerInjectionPoint(50);
f4(v33, -2147483648n);
FuzzerInjectionPoint(51);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(52);
const v37 = f4(v33, -2147483648n);
FuzzerInjectionPoint(53);
try { v37.concat(v37); } catch (e) {}
FuzzerInjectionPoint(54);
const v39 = new BigInt64Array();
FuzzerInjectionPoint(55);
try { v39.entries(); } catch (e) {}
FuzzerInjectionPoint(56);
class C41 {

    p(a43, a44) {
FuzzerInjectionPoint(58);
        try { this.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(59);
        a43 ?? a43;
FuzzerInjectionPoint(60);
        Object.defineProperty(v39, -2, { writable: true, enumerable: true, value: this });
FuzzerInjectionPoint(61);
    }

}
FuzzerInjectionPoint(63);
try { C41.toString(); } catch (e) {}
FuzzerInjectionPoint(64);
const v48 = new C41();
FuzzerInjectionPoint(65);
const v49 = v48?.toLocaleString;
FuzzerInjectionPoint(66);
try { new v49(); } catch (e) {}
FuzzerInjectionPoint(67);
try { v48.p(); } catch (e) {}