
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-2.8029287855581664e+307,-3.0,447906.5306250795,1000.0,-2.220446049250313e-16];
FuzzerInjectionPoint(2);
Uint16Array.prototype = Uint16Array;
FuzzerInjectionPoint(3);
new Uint16Array(128);
FuzzerInjectionPoint(4);
function f8(a9, a10) {
FuzzerInjectionPoint(5);
    try { WeakSet.has(a9); } catch (e) {}
FuzzerInjectionPoint(6);
    return Math.log1p(1e-15);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(WeakSet, 3485, { configurable: true, set: f8 });
FuzzerInjectionPoint(9);
const t8 = {};
FuzzerInjectionPoint(10);
t8.b = 128;
FuzzerInjectionPoint(11);
const t10 = {};
FuzzerInjectionPoint(12);
t10.b = 128;
FuzzerInjectionPoint(13);
const v17 = {};
FuzzerInjectionPoint(14);
v17.g = 128;
FuzzerInjectionPoint(15);
v17.c = 128;
FuzzerInjectionPoint(16);
4096 != 4096;
FuzzerInjectionPoint(17);
const v21 = 3.0 - 3.0;
FuzzerInjectionPoint(18);
v21 != v21;
FuzzerInjectionPoint(19);
const v24 = [];
FuzzerInjectionPoint(20);
v24[Symbol.toPrimitive] = f8;
FuzzerInjectionPoint(21);
for (let v27 = 0; v27 < 100; v27++) {
FuzzerInjectionPoint(22);
    undefined ?? undefined;
FuzzerInjectionPoint(23);
    const v50 = {

        [v24]: 3.0,

        valueOf() {
FuzzerInjectionPoint(26);
            function f32() {
FuzzerInjectionPoint(27);
                let v34 = 0;
FuzzerInjectionPoint(28);
                for (let i = 0; i < 10; i++) {
FuzzerInjectionPoint(29);
                    const t3 = 6.809690776979981;
FuzzerInjectionPoint(30);
                    t3[2] = 6.809690776979981;
FuzzerInjectionPoint(31);
                    const v35 = v34++;
FuzzerInjectionPoint(32);
                    const v36 = v35 + v35;
FuzzerInjectionPoint(33);
                    const v37 = v36 >>> v36;
FuzzerInjectionPoint(34);
                    const v38 = { b: v37 };
FuzzerInjectionPoint(35);
                    const v40 = v34 < 1;
FuzzerInjectionPoint(36);
                    v40 || v40;
FuzzerInjectionPoint(37);
                }
FuzzerInjectionPoint(38);
                const v43 = {};
FuzzerInjectionPoint(39);
                0 < 0;
FuzzerInjectionPoint(40);
            }
FuzzerInjectionPoint(41);
            f32();
FuzzerInjectionPoint(42);
            let v48;
FuzzerInjectionPoint(43);
            try { v48 = ("dNd").match(f32); } catch (e) {}
FuzzerInjectionPoint(44);
            v48 ?? v48;
FuzzerInjectionPoint(45);
        },

    };
FuzzerInjectionPoint(47);
    const v51 = v50.valueOf(v50, v50);
FuzzerInjectionPoint(48);
    const v52 = v51 ?? v51;
FuzzerInjectionPoint(49);
    v52 ?? v52;
FuzzerInjectionPoint(50);
}