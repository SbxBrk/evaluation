
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigInt64Array(3);
FuzzerInjectionPoint(2);
0 & 0;
FuzzerInjectionPoint(3);
const v6 = new Int8Array(0);
FuzzerInjectionPoint(4);
try { v6.findIndex(v6); } catch (e) {}
FuzzerInjectionPoint(5);
new Uint8Array(7);
FuzzerInjectionPoint(6);
new Set();
FuzzerInjectionPoint(7);
[-1.0,-2.2250738585072014e-308,2.2250738585072014e-308,1e-15,-2.2250738585072014e-308,0.4782094134938567,4.0];
FuzzerInjectionPoint(8);
[1000000000.0,-3.0,-0.0,-1e-15,2.220446049250313e-16,1e-15,877048.4718946121];
FuzzerInjectionPoint(9);
const v15 = [2.220446049250313e-16,4.0,-7.889063305485911e+307];
FuzzerInjectionPoint(10);
v15[2] = v15;
FuzzerInjectionPoint(11);
-2147483648 >>> -2147483648;
FuzzerInjectionPoint(12);
class C21 {

    #toString(a23, a24) {
FuzzerInjectionPoint(14);
        let v25 = WebAssembly.JSTag;
FuzzerInjectionPoint(15);
        a23.toString = C21;
FuzzerInjectionPoint(16);
        return v25;
FuzzerInjectionPoint(17);
    }

    static {
FuzzerInjectionPoint(19);
        Object.defineProperty(this, "g", { writable: true, value: this });
FuzzerInjectionPoint(20);
        try { this.bind(v6); } catch (e) {}
FuzzerInjectionPoint(21);
        let v28;
FuzzerInjectionPoint(22);
        try {
FuzzerInjectionPoint(23);
        const t0 = 1000;
FuzzerInjectionPoint(24);
        v28 = t0(1000, this, -2147483648, 1000, -9223372036854775807);
FuzzerInjectionPoint(25);
        } catch (e) {}
FuzzerInjectionPoint(26);
        v28 ?? v28;
FuzzerInjectionPoint(27);
        const v30 = ("message").match(v28);
FuzzerInjectionPoint(28);
        this.g = v30;
FuzzerInjectionPoint(29);
        try { v30(v28, this, this); } catch (e) {}
FuzzerInjectionPoint(30);
    }

}