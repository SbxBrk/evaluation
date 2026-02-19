
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[2,1907267959,-128,8,9495,536870887];
FuzzerInjectionPoint(2);
[2147483649,-1543559670];
FuzzerInjectionPoint(3);
const v2 = [536870887,65535,8,53041,128,2147483647,-268435456,4,4,-9];
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    return v2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new BigUint64Array(3);
FuzzerInjectionPoint(8);
const v9 = new Int16Array(512);
FuzzerInjectionPoint(9);
new Float32Array(129);
FuzzerInjectionPoint(10);
new Int32Array();
FuzzerInjectionPoint(11);
const v19 = Symbol.iterator;
FuzzerInjectionPoint(12);
const v28 = {

    [v19]() {
FuzzerInjectionPoint(14);
        let v21 = 10;
FuzzerInjectionPoint(15);
        const v27 = {

            next() {
FuzzerInjectionPoint(17);
                v21--;
FuzzerInjectionPoint(18);
                const v25 = v21 == 0;
FuzzerInjectionPoint(19);
                return { done: v25, value: v21 };
FuzzerInjectionPoint(20);
            },

        };
FuzzerInjectionPoint(22);
        return v27;
FuzzerInjectionPoint(23);
    },

};
FuzzerInjectionPoint(25);
function f32(a33, a34) {
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
function f35() {
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
function f36() {
FuzzerInjectionPoint(30);
    [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(31);
    let v40 = -1253387612;
FuzzerInjectionPoint(32);
    v40++ >> v40;
FuzzerInjectionPoint(33);
    Math.abs(5);
FuzzerInjectionPoint(34);
    for (let v44 = 0; v44 < 5; v44++) {
FuzzerInjectionPoint(35);
    }
FuzzerInjectionPoint(36);
    function f45(a46) {
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
    try {
FuzzerInjectionPoint(39);
        Object.defineProperty(v9, 4, { writable: true, enumerable: true, set: f45 });
FuzzerInjectionPoint(40);
    } catch(e47) {
FuzzerInjectionPoint(41);
        try {
FuzzerInjectionPoint(42);
            f3();
FuzzerInjectionPoint(43);
        } catch(e49) {
FuzzerInjectionPoint(44);
        }
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
f36();
FuzzerInjectionPoint(48);
f36();
FuzzerInjectionPoint(49);
%OptimizeMaglevOnNextCall(f36);
FuzzerInjectionPoint(50);
f36();