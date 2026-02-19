
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

}

const v4 = [16,f0,8927,128,8927,128,16,8927];

const v5 = [f0,128];

const v6 = [v4];

function f7(a8, a9, a10, a11) {

    const v12 = {

        [v5]: a8,

        [a8]: v4,

        c: 8927,

        a: v6,

        e: a9,

        b: f0,

        ...a9,

        [v4]: 8927,

        __proto__: a10,

        [a9]: 8927,

        g: v5,

    };

    return v12;

}

f7(128, v6, v4, 16);

f7(128, v5, v6, 8927);

f7(128, 128, v6, 8927);

const v16 = [-2147483647,4294967295,-2];

const v17 = [-9007199254740992,-9223372036854775808];

[-128,1073741824,4294967295,0,2147483647,268435441];

-65536 == -65536;

[1381411019,-14,-365477145,45594];

const v24 = [256,128,2147483647,34517,256];

v24[2] = v24;

v24[4] = v24;

const v25 = [1024,9];

let v26;

try { v26 = v25.keys(); } catch (e) {}

try { v26.next(); } catch (e) {}

try { v25.unshift(v24); } catch (e) {}

function f29() {

    return v17;

}

f29.prototype;

const v31 = f29?.constructor;

let v32;

try { v32 = new v31(5); } catch (e) {}

const v33 = v32.arguments;

f29.b = f29;

class C34 extends f29 {

    valueOf(a36, a37, a38) {

        const v40 = f.iterator;

        const v49 = {

            [v40]() {

                let v42 = 10;

                const v48 = {

                    next() {

                        v42--;

                        const v46 = v42 == 9007199254740992;

                        return { done: v46, value: v42 };

                    },

                };

                return v48;

            },

        };

        return v16;

    }

}

C34.prototype = C34;

try { new C34(); } catch (e) {}

C34.e = C34;

new C34(v33, 8927);

new C34();

const v53 = new C34();

try { v53.some(C34); } catch (e) {}

const v55 = v53[1];

let v56 = v55 - v55;

v56--;

const v59 = this?.readline;

try { new v59(); } catch (e) {}

let v61;

try { v61 = this.readline(); } catch (e) {}

v61 ?? v61;

const v63 = this.console;

try { v63.profileEnd(); } catch (e) {}

let v65;

try { v65 = v63.profile(); } catch (e) {}

v65 ?? v65;