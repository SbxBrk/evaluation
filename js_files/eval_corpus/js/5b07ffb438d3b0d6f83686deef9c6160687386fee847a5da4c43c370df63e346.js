
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
new Date();
FuzzerInjectionPoint(3);
const v3 = /Nj(?:ab){4,7}4kza[\0]/dvi;
FuzzerInjectionPoint(4);
const v4 = /a\W/dsi;
FuzzerInjectionPoint(5);
const v5 = /[\ca]/dvsiy;

function f9(a10, a11, a12, a13) {
FuzzerInjectionPoint(7);
    const v20 = {

        10: a11,

        d: 16506,

        [a10](a15, a16) {

            Object.defineProperty(a16, "c", { configurable: true, enumerable: true, get: Date, set: Date });
FuzzerInjectionPoint(12);
            class C18 extends a16.constructor {

                static d = this;

                #d;

            }
FuzzerInjectionPoint(16);
            new C18();
FuzzerInjectionPoint(17);
            return -980765026;

        },

        f: v4,

        a: -4294967295,

    };
FuzzerInjectionPoint(22);
    return v20;

}
FuzzerInjectionPoint(24);
f9[Symbol.toPrimitive] = Date;

f9(f9, -4294967295, 16506, v4);
FuzzerInjectionPoint(26);
f9(v4, -4294967295, -980765026, v5);
FuzzerInjectionPoint(27);
f9(v4, -4294967295, -4294967295, v3);
FuzzerInjectionPoint(28);
[0.2676460426637288,-2.2250738585072014e-308];
FuzzerInjectionPoint(29);
[2.644436781707004];
FuzzerInjectionPoint(30);
const v30 = [255,8,-4,1,1318086974];
FuzzerInjectionPoint(31);
const v33 = new BigInt64Array();
FuzzerInjectionPoint(32);
function f34() {

    const v45 = {

        valueOf() {

            const v36 = async (a37, a38, a39) => {
FuzzerInjectionPoint(36);
                await v30;

            };

            const v41 = this?.__defineGetter__;
FuzzerInjectionPoint(39);
            try { new v41(-268435456, v33); } catch (e) {}
FuzzerInjectionPoint(40);
            try { ("dNd").fontcolor(-1741610950n); } catch (e) {}

            const t6 = "dNd";

            t6[2699094064] -= v30;
FuzzerInjectionPoint(43);
            return this;
FuzzerInjectionPoint(44);
        },

    };
FuzzerInjectionPoint(46);
    v45.valueOf(v45, v45, 64);
FuzzerInjectionPoint(47);
}

for (let v47 = 0; v47 < 100; v47++) {
FuzzerInjectionPoint(49);
    f34();
FuzzerInjectionPoint(50);
}