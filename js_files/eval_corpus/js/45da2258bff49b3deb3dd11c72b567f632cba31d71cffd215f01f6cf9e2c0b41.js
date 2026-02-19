
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4) {
FuzzerInjectionPoint(2);
    try { a4.toWellFormed(); } catch (e) {}
FuzzerInjectionPoint(3);
    const v14 = {

        __proto__: a4,

        e: "undefined",

        3: "63515",

        d: "-1",

        f: "63515",

        c: "-1",

        [a4]: "-1",

        b: "-1",

        set h(a7) {
FuzzerInjectionPoint(13);
            const v8 = %WasmStruct();
FuzzerInjectionPoint(14);
            [-3.0,-9.102780779204994e+307,-Infinity];
FuzzerInjectionPoint(15);
            [-2.220446049250313e-16,-1e-15,0.0,1000000000.0,383.8761975828452,-1.527137363143222e+308,906714.176678502,-967.9455336179166,-3.0,8.564984977185887];
FuzzerInjectionPoint(16);
            [0.24298232327679492,-267610.97893258,-500.813033201075,333863.90180804697,-1.7976931348623157e+308];
FuzzerInjectionPoint(17);
            new WeakSet();
FuzzerInjectionPoint(18);
        },

    };
FuzzerInjectionPoint(20);
    return v14;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v15 = f3("63515");
FuzzerInjectionPoint(23);
const v16 = f3("undefined");
FuzzerInjectionPoint(24);
const v17 = f3("-1");
FuzzerInjectionPoint(25);
const v18 = ["-1",v17];
FuzzerInjectionPoint(26);
const v19 = ["63515",v16,f3];
FuzzerInjectionPoint(27);
const v20 = [v15,v18,v19,v19];
FuzzerInjectionPoint(28);
try { v20.flat(); } catch (e) {}
FuzzerInjectionPoint(29);
class C22 {

    ["-1"] = v19;

    #n(a24, a25) {
FuzzerInjectionPoint(32);
        a25 < v18 ? a25 : v18;
FuzzerInjectionPoint(33);
        ("undefined").length;
FuzzerInjectionPoint(34);
        return v20;
FuzzerInjectionPoint(35);
    }

    c = "63515";

    static set d(a30) {
FuzzerInjectionPoint(38);
        const v31 = a30 << this;
FuzzerInjectionPoint(39);
        Object.defineProperty(v18, v20, { writable: true, configurable: true, enumerable: true, set: f3 });
FuzzerInjectionPoint(40);
        super[a30] = v31;
FuzzerInjectionPoint(41);
        f3("undefined");
FuzzerInjectionPoint(42);
    }

}
FuzzerInjectionPoint(44);
C22.prototype = C22;
FuzzerInjectionPoint(45);
const v33 = new C22();
FuzzerInjectionPoint(46);
v33.c = v33;
FuzzerInjectionPoint(47);
const v34 = new C22();
FuzzerInjectionPoint(48);
v34.b = v34;
FuzzerInjectionPoint(49);
const v35 = new C22();
FuzzerInjectionPoint(50);
const v36 = v35?.__defineGetter__;
FuzzerInjectionPoint(51);
try { new v36(f3, v17); } catch (e) {}
FuzzerInjectionPoint(52);
try { ("1073741823").substr("-1", "-1"); } catch (e) {}
FuzzerInjectionPoint(53);
const t52 = "1073741823";
FuzzerInjectionPoint(54);
delete t52.length;