
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C3 {

    static #a;

}
FuzzerInjectionPoint(6);
const v4 = new C3();
FuzzerInjectionPoint(7);
new C3();
FuzzerInjectionPoint(8);
class C7 extends C3 {

    constructor(a9, a10, a11, a12) {
FuzzerInjectionPoint(10);
        super();
FuzzerInjectionPoint(11);
        try { a9(C7); } catch (e) {}
FuzzerInjectionPoint(12);
        const v14 = %WasmArray();
FuzzerInjectionPoint(13);
        function F15(a17, a18, a19, a20) {
FuzzerInjectionPoint(14);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
            this.c = a19;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        new F15(6, 6, this, this);
FuzzerInjectionPoint(18);
        Object.defineProperty(this, "g", { configurable: true, enumerable: true, set: f0 });
FuzzerInjectionPoint(19);
    }

}
FuzzerInjectionPoint(21);
new C7(8015);
FuzzerInjectionPoint(22);
new C7(8015, C3, C3);
FuzzerInjectionPoint(23);
new C7(8015, v4);
FuzzerInjectionPoint(24);
const v26 = [65535,-506594233,7,0,1484558058,-865541342];
FuzzerInjectionPoint(25);
[268435441,536870887,0];
FuzzerInjectionPoint(26);
class C28 {

}
FuzzerInjectionPoint(28);
const v29 = %WasmStruct();
FuzzerInjectionPoint(29);
v4[1158] = C3 += v4;
FuzzerInjectionPoint(30);
const v30 = [16764,-2147483649,-9223372036854775808,1024,9748,536870887,-1919162870];
FuzzerInjectionPoint(31);
const v31 = [7,1073741823,9223372036854775807,-11,4294967297,54762];
FuzzerInjectionPoint(32);
const v32 = [9007199254740990,65536,-1912040811,536870888,-2526,2147483648,490691471,-11,333307350,-1262076378];
FuzzerInjectionPoint(33);
Object.defineProperty([1020978082,1185749877,1073741824,-46057,-9223372036854775807,4,1073741824,1268,443388003,1885777381], v30, { writable: true, configurable: true, enumerable: true, value: v30 });
FuzzerInjectionPoint(34);
v31["keys"](...v31, -9007199254740991, C28, ...v26);
FuzzerInjectionPoint(35);
gc();
FuzzerInjectionPoint(36);
([-865879.4747004735]).fill();
FuzzerInjectionPoint(37);
([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill.call(4294967296);
FuzzerInjectionPoint(38);
-5.408569608087317 << -5.408569608087317;
FuzzerInjectionPoint(39);
try { v32(); } catch (e) {}
FuzzerInjectionPoint(40);
C28 === "boolean";