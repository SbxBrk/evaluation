
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C4 extends Map {

    static {
FuzzerInjectionPoint(3);
        try { Map(); } catch (e) {}
FuzzerInjectionPoint(4);
        gc({ execution: "async", type: "major" });
FuzzerInjectionPoint(5);
    }

    [Map];

}
FuzzerInjectionPoint(8);
new C4();
FuzzerInjectionPoint(9);
new C4();
FuzzerInjectionPoint(10);
new C4();
FuzzerInjectionPoint(11);
new Float64Array(1223);
FuzzerInjectionPoint(12);
new Uint32Array(6);
FuzzerInjectionPoint(13);
new Uint8ClampedArray(16);
FuzzerInjectionPoint(14);
function f24(a25) {
FuzzerInjectionPoint(15);
    return a25;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v29 = Symbol.iterator;
FuzzerInjectionPoint(18);
const v33 = {

    [v29]() {
FuzzerInjectionPoint(20);
        const v32 = {

            next() {
FuzzerInjectionPoint(22);
                return this;
FuzzerInjectionPoint(23);
            },

        };
FuzzerInjectionPoint(25);
        return v32;
FuzzerInjectionPoint(26);
    },

};
FuzzerInjectionPoint(28);
class C34 {

    static {
FuzzerInjectionPoint(30);
        function f36(a37, a38, a39, a40) {
FuzzerInjectionPoint(31);
            try {
FuzzerInjectionPoint(32);
                [] = a39;
FuzzerInjectionPoint(33);
                const v41 = new f36(C34, f36, a38, a37);
FuzzerInjectionPoint(34);
                v41 ? v41 : Symbol;
FuzzerInjectionPoint(35);
                a37[9] /= f24;
FuzzerInjectionPoint(36);
            } catch(e43) {
FuzzerInjectionPoint(37);
            }
FuzzerInjectionPoint(38);
            return this;
FuzzerInjectionPoint(39);
        }
FuzzerInjectionPoint(40);
        f36(13n, 256n, v33);
FuzzerInjectionPoint(41);
    }

}
FuzzerInjectionPoint(43);
const v45 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(44);
for (let v46 = 0; v46 < 5; v46++) {
FuzzerInjectionPoint(45);
    [v45[v46]];
FuzzerInjectionPoint(46);
}